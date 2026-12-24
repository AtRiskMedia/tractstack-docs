---
title: Edit a page recipe
description: How do I change how a video becomes a page?
type: how-to
reader: site owner
sources: [C-VIDEO-08, C-VIDEO-09, C-AI-12, C-AI-13]
needs: Video on; Claude or AssemblyAI key for test runs; admin or editor; all install modes
checked: 2026-12-13, branch four
---

**For:** admins and editors who want video pages with a different shape, design or voice.
**Needs:** **Video** on. A Claude or AssemblyAI key to test-run a section. See [Connect Bunny Stream and AssemblyAI](/guides/video/connect-bunny-and-assemblyai/).

A page recipe (**Page recipes** tab) is a saved definition of how a video becomes a page. It lists the page's sections in order. Each section is one of three kinds:

| Kind      | What it makes                                                             |
| --------- | ------------------------------------------------------------------------- |
| `text`    | One pane of copy written from the whole transcript, such as the intro     |
| `player`  | The video player pane. No AI is used                                      |
| `moments` | One pane for each moment, written from that moment's words and selections |

Tract Stack ships one recipe, "Video moments". Every field is listed in the [Page recipes reference](/reference/page-recipes/).

## Open or create a recipe

1. Open **Transcripts**, then the **Page recipes** tab.
2. To start from the shipped recipe, click **Duplicate** on "Video moments", then **Edit** on the copy.
3. To start empty, type a name in **New recipe title** and click **Create**.
4. To load a recipe file, click **Import JSON** and choose a `.json` file.

Each recipe row also has **Export** (download its JSON file) and **Delete**.

## Change a section

1. In the builder, pick a section under **Blocks**. Use **Move up** and **Move down** to change the order.
2. Choose the **Design** the copy goes into (for moments, **Moment design**). A design is the styled container the copy is placed in: its background, spacing and text styles.
3. Edit the **Prompt**: **System** and **User template**.
4. To add a value to the user template, click it under **Placeholders (click to add to the user template)**. For example, `{{TRANSCRIPT}}` is the corrected transcript, `{{RANGE_TEXT}}` is everything said in the moment, and `{{QUOTES}}` is the moment's quote selections, one per line.
5. For a `moments` section, set which selection types it uses:
   - **Allowed span types**;
   - **Expected span types (a moment without one is still written)**;
   - **Verbatim span types**: selections of these types must appear word for word, or a warning is shown.

:::caution[Limit]
Only single-column designs are accepted for copy sections. The player section's design must contain the Bunny player.
:::

## Set the seek button and breaks

- Under **Seek button**, change the label (default **Watch this Moment**) and pick a style. The button is added to each moment pane after its copy is written. It plays the video from that moment.
- Turn on **Visual break before each moment** and add shapes. Breaks use the shapes in order, then start again.

## Set the stripes

Under **Stripes**, choose a **First colour** and a **Second colour**. A page made from this recipe alternates between them, pane by pane. Visual breaks need two different colours.

## Test-run a section

1. In a section, click **Test-run**.
2. Fill in the **Sample values**, for example a sample transcript or moment text.
3. Click **Run**. You see the section as it would be written.

Nothing is saved by a test run. It calls the model on your Claude key, or your AssemblyAI key when the site has no Claude key, like a real run.

## Save and check the model name

1. Click **Save Recipe**.
2. If the recipe has a problem, you see **Not saved: fix the errors listed below.** and a list under **Errors**. Fix each one and save again.
3. Points to check, but not blocking, are listed under **Warnings**.

A recipe does not have to name a model: without one, the default model of the service that writes your site's text is used. When you save, every model name the recipe does give is looked up in that service's list of models:

- a name not in the list is an error;
- a model with a retirement date is a warning;
- if the list cannot be reached, that is a warning, and the last list fetched is used.

The model, its token limit, temperature and time limit are set in the recipe file (`llm`), for the whole recipe or per section. The builder does not show them. To change them, click **Export**, edit the file, and load it back with **Import JSON**. See the [Page recipes reference](/reference/page-recipes/) for the field names and the shipped values.

:::caution[Limit]

- One video per recipe, and one `moments` section per recipe.
- The model can only be one that the service writing your site's text offers: Claude's list with a Claude key, the AssemblyAI gateway's list without one.
- A `temperature` in a recipe is no longer sent to the model. Saving a recipe that has one shows a warning.
- A section's time limit can only be raised above 90 seconds, not lowered.
- Selection types are fixed at three: headline, anecdote, quote.
  :::

## Check it worked

- The recipe is listed in **Page recipes** with no error.
- In **Create Web Page**, the recipe can be chosen in **Choose a page recipe**.

## Related

- [Page recipes reference](/reference/page-recipes/)
- [Files and folders](/reference/files-and-folders/): recipes are stored per site in `config/<site>/recipes/<category>/<name>.json`
- [How AI output becomes editable content](/how-it-works/ai-content/)
- [Create and update a page from a video](/guides/video/create-and-update-a-video-page/)
