# tiny_textsnippets

A TinyMCE editor plugin for Moodle that lets a user insert one of their saved
text snippets directly into the editor, via a toolbar button and Insert menu
item.

This plugin is the editor-side UI only. It depends on the
[`local_textsnippets`](../../../../local/textsnippets) plugin, which owns the
snippet/category data and exposes the `local_textsnippets_get_snippets` web
service this plugin calls.

## Requirements

- Moodle with the `local_textsnippets` plugin already installed.
- Node.js `>=22.11.0 <23` to build the AMD JavaScript (check `package.json`
  at the repo root for the exact range). If you're on an older Node version
  via `nvm`:

  ```bash
  nvm install 22.22.3
  nvm use 22.22.3
  ```

## Installing

1. Make sure `local_textsnippets` is installed first — this plugin's button
   won't do anything useful without it.
2. Place this directory at `lib/editor/tiny/plugins/textsnippets`.
3. Install JS build dependencies (once per environment) from the project
   root:

   ```bash
   npm install
   ```

4. Build the AMD JavaScript, scoped to this plugin for speed:

   ```bash
   cd lib/editor/tiny/plugins/textsnippets
   npx grunt amd
   ```

5. Run the Moodle upgrade so the plugin, its `tiny/textsnippets:use`
   capability, and lang strings get registered:

   ```bash
   php admin/cli/upgrade.php
   ```

   (or visit Site administration → Notifications in the browser).

6. Purge caches so the new strings/JS/icon are picked up:

   ```bash
   php admin/cli/purge_caches.php
   ```

## Usage

1. Open any page with the full TinyMCE editor (course summary, assignment
   description, forum post, etc.).
2. Click the **Insert text snippet** button in the toolbar, or find it under
   the **Insert** menu.
3. A modal opens listing your saved snippets (fetched from
   `local_textsnippets`). Hover over a snippet to preview its content as a
   tooltip (truncated to 20 characters).
4. Click a snippet to insert its content at the cursor and close the modal.

## Troubleshooting

- **Clicking the button does nothing, or the console shows an
  `external_functions` / `invalidrecord` error**: the compiled JS in
  `amd/build` is stale (doesn't match `amd/src`). Rebuild with
  `npx grunt amd` and purge caches.
- **Debugging warning about a missing `tiny/textsnippets:use` capability**:
  the plugin hasn't been upgraded yet — run `admin/cli/upgrade.php`.
- **Toolbar icon looks blank**: add an icon at `pix/icon.svg`, then purge
  caches (no version bump or upgrade needed, it's just an asset).
- **Modal opens but the list is empty**: you don't have any snippets saved
  yet — create one via `local_textsnippets`'s snippet management page.
