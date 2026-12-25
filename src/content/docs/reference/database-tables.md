---
title: Database tables
description: The tables in a site's database, the seed content, and the fixed database options.
type: reference
reader: developer, operator
sources:
  [
    C-MODEL-17,
    C-MODEL-18,
    C-OPS-13,
    C-ANALYTICS-19,
    C-SESSION-01,
    C-SESSION-04,
    C-COMMERCE-20,
    fix A4,
  ]
needs: none
checked: 2026-12-13, branch four
---

This page lists the tables in each site's database, by area. Every site has its own database: a SQLite file, or a Turso database.

## Where the database is

| Kind         | Where                                           | Set by                                                                                  |
| ------------ | ----------------------------------------------- | --------------------------------------------------------------------------------------- |
| Local SQLite | `<GO_BACKEND_PATH>/db/<tenantId>/tractstack.db` | Default                                                                                 |
| Turso        | The URL in the site's `env.json`                | `TURSO_ENABLED`, `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` in `config/<tenant>/env.json` |

A site marked Turso with a missing URL or token fails to start. It does not fall back to a local file.

## How tables are made

- At every start, for each active or reserved site, the server sends every `CREATE TABLE IF NOT EXISTS` and `CREATE INDEX IF NOT EXISTS` as one batch.
- That covers 46 tables (3 of them FTS5 search tables) and 52 indexes.
- A new table or index reaches an existing database at its next start.
- There is no `ALTER TABLE`, no version table and no migration runner. A new column on an existing table does not reach an existing database.
- At start the server also repairs broken content references and makes sure the main admin row exists.

## Content

| Table                     | Holds                                                                                                                                                            |
| ------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tractstacks`             | Groups of pages. Internal; there is no screen for them                                                                                                           |
| `storyfragments`          | Pages. Slug is unique. Also `social_image_path`, `tailwind_background_colour`, `menu_id`, `tractstack_id`                                                        |
| `panes`                   | Panes (sections of a page). Slug is unique. Also `options_payload`, `is_context_pane`, `pane_type`                                                               |
| `storyfragment_panes`     | Which panes are on which page; `weight` is the order                                                                                                             |
| `markdowns`               | The text of panes                                                                                                                                                |
| `menus`                   | Menus                                                                                                                                                            |
| `beliefs`                 | Questions a visitor can answer                                                                                                                                   |
| `epinets`                 | Funnels                                                                                                                                                          |
| `files`                   | Uploaded images                                                                                                                                                  |
| `file_panes`              | Which files a pane uses                                                                                                                                          |
| `resources`               | Records of your own content types: `id`, `title`, `slug` (unique), `category_slug`, `oneliner`, `options_payload`, `action_lisp`                                 |
| `file_resources`          | Which files a resource uses                                                                                                                                      |
| `storyfragment_topics`    | Topics                                                                                                                                                           |
| `storyfragment_has_topic` | Which topics a page has                                                                                                                                          |
| `storyfragment_details`   | Page descriptions                                                                                                                                                |
| `storyfragment_meta`      | Page values by key. Keys in use: `striping` (public), `story` (admins and editors only)                                                                          |
| `pane_meta`               | Pane values by key, kept beside the pane and never in its options. Key in use: `made`, the record of what made the pane (admins and editors only). New in 2.17.0 |
| `pane_details`            | A context page's description and share image path, one row per pane. New in 2.17.0                                                                               |
| `redirects`               | `New in 4`. Old page slugs and where they now lead: `from_slug` (unique), `to_slug`, `created_at`                                                                |

## Search

FTS5 tables, tokenizer `porter unicode61`:

| Table                        | Indexes                    |
| ---------------------------- | -------------------------- |
| `pane_content_fts`           | Pane text                  |
| `storyfragment_metadata_fts` | Page title and description |
| `resource_body_fts`          | Resource bodies            |

Rebuild all three with `tractstack-go --rebuild-fts`.

## Visitors and analytics

| Table          | Holds                                                                                                 |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `fingerprints` | One row per visitor id                                                                                |
| `visits`       | One row per visit                                                                                     |
| `leads`        | Visitor profiles                                                                                      |
| `actions`      | Page views, reading time and clicks                                                                   |
| `heldbeliefs`  | Visitors' answers: `id`, `belief_id`, `fingerprint_id`, `verb`, `object`, `updated_at`                |
| `campaigns`    | Campaign details a visit can point at: `name`, `source`, `medium`, `term`, `content`, `http_referrer` |

Rows in `actions`, `heldbeliefs`, `visits` and `fingerprints` are never deleted by any job. The only delete removes `heldbeliefs` rows when their belief is deleted.

## Staff

| Table          | Holds                                                                             |
| -------------- | --------------------------------------------------------------------------------- |
| `admins`       | Staff accounts. `role` is `admin` or `editor`; `is_main` marks the one main admin |
| `admin_tokens` | Staff password reset tokens                                                       |
| `lead_tokens`  | Visitor codeword reset tokens                                                     |

## Store and bookings

| Table                | Holds                                                  |
| -------------------- | ------------------------------------------------------ |
| `bookings`           | Bookings                                               |
| `booking_holds`      | Appointment times held during checkout                 |
| `sales`              | Paid orders                                            |
| `sale_refunds`       | Refunds                                                |
| `shopify_webhooks`   | Shopify webhook deliveries                             |
| `shopify_sync_state` | One row: the time of the last successful Shopify sync  |
| `email_outbox`       | Emails waiting to be sent, and sent emails for 14 days |

Products and services are rows in `resources`.

## Video

| Table                    | Holds                                 |
| ------------------------ | ------------------------------------- |
| `video_pipeline_jobs`    | Upload and transcription jobs         |
| `bunny_webhook_events`   | Bunny webhook deliveries              |
| `transcripts`            | Transcripts                           |
| `transcript_word_chunks` | Transcript words, 2,000 words per row |
| `transcript_edits`       | Corrections to transcripts            |
| `transcript_moments`     | Marked moments                        |

## Created and not used

These tables are created and no code outside tests uses them: `files_resource`, `stories`, `transcript_overrides`, `aai_tokens_used`.

## Seed content

When a site is activated it gets:

| Item            | Value                                                                             |
| --------------- | --------------------------------------------------------------------------------- |
| Tract stack     | slug `HELLO`, title "Tract Stack"                                                 |
| Page            | slug `hello`, empty                                                               |
| Funnel (epinet) | "My Tract Stack", steps "Entered Site", "Experienced Site", "Experienced Content" |

Seeding runs only at activation. A site whose database file is replaced by an empty one gets empty tables and no seed.

## Fixed options

| Option                      | Value                                                           |
| --------------------------- | --------------------------------------------------------------- |
| SQLite foreign keys         | On (local SQLite only; no foreign-key setting is sent to Turso) |
| SQLite journal              | WAL                                                             |
| SQLite busy timeout         | 5,000 ms                                                        |
| SQLite transactions         | Immediate (write lock at `BEGIN`)                               |
| Turso transactions          | `BEGIN IMMEDIATE`                                               |
| Query deadline              | 15 s                                                            |
| Start-up work deadline      | 5 minutes                                                       |
| Panes saved per transaction | 5                                                               |

These options cannot be changed by a setting.

## Related

- [Back up and restore](/guides/operate/back-up-and-restore/)
- [Files and folders](/reference/files-and-folders/)
- [What the server remembers about a visitor](/how-it-works/what-the-server-remembers/)
