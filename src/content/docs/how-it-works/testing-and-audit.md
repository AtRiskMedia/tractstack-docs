---
title: How it is tested
description: How much testing stands behind the Tract Stack code, and what is not tested?
type: explanation
reader: developer, technical buyer
sources:
  [
    C-QUALITY-01,
    C-QUALITY-02,
    C-QUALITY-03,
    C-QUALITY-04,
    C-QUALITY-05,
    C-QUALITY-06,
    C-QUALITY-07,
    C-QUALITY-08,
    C-QUALITY-09,
    C-QUALITY-10,
    "QUALITY Summary",
    "QUALITY Defaults",
    "QUALITY For the docs",
    "fixes A3, A1, A2, real-404, A4, A5: As built test runs",
  ]
needs: nothing to read; Go with cgo to run the backend tests
checked: 2026-12-20, branch installer
---

**For:** developers and technical buyers. **Needs:** nothing to read this page.

## The idea

The Go backend has an automated test suite of 906 test functions that runs offline, against the same database engine the product ships with. Outside services are replaced by stand-ins that can fail on purpose. Some shell scripts are run from the tests. Before the 2.9.0 release, both codebases went through a recorded audit. The Astro package has strict type and format checks, but no tests inside its repository. Nothing runs the tests automatically.

## The Go test suite

Counted on 13 December 2026, before the Tract Stack 4 fixes:

| Measure                                          | Count                   |
| ------------------------------------------------ | ----------------------- |
| Source files and lines                           | 299 files, 76,607 lines |
| Test files and lines                             | 204 files, 38,009 lines |
| Test functions                                   | 906, plus 1 benchmark   |
| Tests and subtests that pass with the `fts5` tag | 1,106                   |
| Failures                                         | 1                       |
| Time for a full run                              | 31.7 seconds            |

The one failure, `TestWriteFileAtomicKeepsPerm`, comes from a default file permission rule on the test machine's scratch folder. It passes in a folder without that rule. A run with the race detector found no data race.

Three Tract Stack 4 fixes changed Go code, and each added Go tests: the creative pane filter, the site language setting and redirects for moved pages. The other built fixes changed only the Astro package and were checked by scripts kept outside it. After each fix, the full Go suite was run again, with the same single failure.

## Tests against the real database engine

51 test files open real SQLite databases with full-text search built in, which is the engine the product ships. They cover content saves, analytics, search, repair of broken links between rows, the email outbox, Shopify webhooks, sales and transcripts.

These files run only with the `fts5` build tag. Without it, they are skipped and nothing warns you.

## The Turso stand-in

The tests include a stand-in for Turso's HTTP protocol that runs inside the test process. It can answer, drop a request, return an error, stall or add delay on purpose. Tests for retries, slow start-ups and keeping one failed site from stopping the others use it. No network is needed.

It covers the protocol only as far as the database driver uses it. It is not a real Turso.

## The HTTP API in process

43 test files call the API's handlers directly, and 13 start a small in-process server in place of an outside service. A shared helper builds a whole site in a temporary folder. The middleware tests cover cross-site checks, origin checks, request size limits, live streams, feature switches, site lookup and session restore.

## Scripts run from tests

The tests run the real build script (the concierge) with bash, against stand-ins for the commands a build calls. Other tests copy the installer's functions out by name and run them the same way: its arguments, its first checks, the certificate steps, the unit files and the nginx block. The uninstall and upgrade scripts' functions are run too. No test runs a whole install.

## Drift guards

Two tests fail when files fall out of step with the code:

- one checks that `env.example` lists the settings the code reads;
- one checks that the backend's list of built-in code hooks matches the files the Astro package writes. It needs the `astro-tractstack` checkout beside `tractstack-go`, and is skipped without it.

## Static checks

- Go: `go vet` and `gofmt` report nothing.
- Astro package: strict TypeScript and Prettier report nothing.
- `.astro` files get no type check. There is no JavaScript linter: the `lint` script checks formatting only.

## The recorded audit

A read-only audit of both repositories, on 29 November 2026, became 40 fix plans. 39 were closed and 1 was set aside: changes to existing database columns (migrations). The result was released as 2.9.0 on 9 December 2026, after five production sites ran the audit code.

For the later plans, the commit messages record mutation testing done by hand: deliberate faults put into the fixed code to see whether the tests catch them. They record 561 of 562 Go mutations caught and 244 of 245 frontend mutations caught; the two not caught were judged to change nothing. No mutation tool is in either repository, so this cannot be re-run.

## Frontend behaviour tests

The editor and the visitor page scripts have 54 behaviour test scripts that run the package's real modules, some in a headless browser. They are kept in a private folder outside the package, so they do not ship with it. The visitor check now fails 4 of 69 checks, about Go Back after a restart and a dropdown answer reaching the page. The cause has not been confirmed.

## What follows from this

- The backend's database code, retries and build script are exercised by tests you can run yourself.
- The frontend has no tests you can run from its repository.

## Limits of this design

- There is no CI. Tests run only when someone runs them.
- No coverage figure is measured.
- Test lines are spread unevenly. For example, the domain layer has 2,574 source lines and 67 test lines, and 33 packages have no test file.
- The Astro package has no tests inside it.
- Nothing in either repository tests the Astro site against a running backend.
- The multi-site and hosted checks in the 2.9.0 release checklist were not run, because production had no multi-site install.
- There are no fuzz tests.
- The Tract Stack 4 fixes are built and tested, and not yet run on a live site.

:::note[In the code]

- Run the Go tests: `go test -tags fts5 ./...`. The cross-repo test needs `-count=1`. `make check` runs `go vet -tags fts5 ./...` only.
- Production builds use the tag `sqlite_fts5`; tests and the Makefile use `fts5`. Both turn on full-text search in the SQLite driver.
- Turso stand-in: `internal/infrastructure/persistence/tursoretry/tursotest/`.
- Site test helper: `newFeaturesTestSite`. Concierge host: `newConciergeHost`. Drift guards: `TestEnvExampleMatchesCode`, `TestCoreBladesMatchPackage`.
- Astro package: `pnpm tsc`, `pnpm lint` (`prettier --check .`). A release runs `pnpm format && pnpm tsc && pnpm build`.
- Minimums: Go 1.26.10 (`go.mod`), Node 22.23.4.
  :::

## Related

- [Install a development copy](/tutorials/install-dev-copy/)
- [Commands and scripts](/reference/commands/)
- [What changed in Tract Stack 4](/reference/release-notes/)
