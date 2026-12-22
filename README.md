# Vice Timeline

[中文](README.zh.md)

A second sidebar for DeepSeek Harness (DSH) that keeps your recent conversations in view while you keep managing projects by workspace.

![Vice Timeline in the DSH window](assets/screenshot-1.png)

> Illustrative preview only. The workspace names, conversation titles, timestamps, messages, and activity shown in the preview are fictional.

## Why

The native DSH sidebar is workspace-first. That is the right way to manage projects, but when you move between several repositories and clients, the conversation you were just working on can disappear deep inside another workspace.

**Vice Timeline** sits to the right of the native sidebar. The project tree stays exactly where it was, and a second, compact column shows what you have been working on recently across every workspace. It is meant to keep recent work visible so attention does not drift when switching projects.

## Features

- **A second persistent column**, 300px wide by default, beside the unlocked native sidebar. The main conversation area makes room for it; the native project tree is not replaced.
- **Today / All chats** in that order, each with a live count:
  - **Today** shows conversations whose latest user prompt falls on the local calendar day, newest first.
  - **All chats** shows all openable conversations, newest first. Pinned sessions are not moved out of time order.
- **Today overrides for the current day**: in **All chats**, every row not currently in Today has an **Add to Today** side button; once included, the same button becomes **Remove from Today**. In **Today**, every row has **Remove from Today**. A first click never changes the list: it opens an inline **Confirm / Cancel** step (focus moves to the Confirm button). Clicking **Confirm** applies the change, while **Cancel**, Escape, clicking outside, switching tabs or collapsing the timeline dismisses it. Removing a natural Today row hides it from Today while keeping it in All chats, where it can be added back. Added rows stay in the normal newest-first order rather than being pinned. Overrides are stored for the current local date only and reset automatically on the next day.
- **Unread always stays in Today**: any unread conversation that is not already in the main Today list appears in a separate **Unread** section below it, with a live count (old, new, or all unread sources; failed-unread counts too). Unread rows can be promoted into the main Today list with **Add to Today**; removing an unread row from the main list moves it down into Unread instead of hiding it. Once marked read, it leaves Today unless it is a natural or manually added Today row. The **Today** tab count includes both the main list and the Unread section. The section is derived live from DSH's session status, so marking a chat unread/read from the native menu updates it immediately.
- **Workspace label inside each title block**: a small folder tag sits above the title, so mixed-project rows remain easy to identify. Long names are ellipsized with the full name on hover.
- **Native right-click session menu**: right-click a row (or press the Context Menu key / Shift+F10) to use DSH's own session actions. The menu includes **Mark as unread / Mark as read** and **Rename**, plus the native pin, fork, Copy Session ID, open-in-app and archive actions. The rename dialog and read state are the official DSH ones.
- **Two ways to collapse**: click the far-right toggle in the native workspace header row, or click the Vice Timeline title block itself. The far-right control stays available to expand again; keyboard focus moves to it when the title is used. The native search, view-options and add-workspace icons keep their styles and spacing; the row simply makes a 32px slot for the toggle.
- **Automatic space handling**: when the native sidebar search opens, the sidebar collapses to its rail, or the center column would get less than about 420px, the timeline temporarily yields its width and returns according to the saved preference.
- **Preference memory**: Today / All, collapsed state and today-only additions/removals live in browser `localStorage`.
- **Theme-aware styling**: colors come from DSH's theme tokens, with light/dark and reduced-motion support.
- **Status at a glance**: running (including a running direct subagent), waiting interaction, completed-unread and failed states use both a colored dot and a neutral label. The active conversation is highlighted only while a conversation view is active.
- **Loading state**: before the session and workspace lists arrive, counts show `…` and the column says it is loading instead of claiming there are no conversations.

## Install

From GitHub (no build step is required):

```bash
dsh plugin --profile web add github:a-big-fish/dsh-vice-timeline
```

For DSH Desktop, use **Plugins → Add plugin** and enter:

```text
github:a-big-fish/dsh-vice-timeline
```

The package also ships as an ordinary DSH bundle (`dsh.bundle.patch`), so a Git Release tarball or a local checkout works the same way.

## Compatibility

- Declared range: `^0.3.0-rc.4`.
- Verified on **DSH 0.3.0-rc.4, Windows Desktop**: bundle load and client-slot activation, column/center measurements, Today and All counts and live updates, tab switching, title and button collapse plus restore, preference persistence, native search hide/restore, right-click menu content, workspace-label resolution, sidebar drag-handle hit testing, and the full Today override round-trip with confirmation: request add (count and storage unchanged) → cancel → request add → Confirm → persisted → request remove → cancel → request remove → Confirm → natural Today remove/restore with Confirm → restore baseline. Also verified via the native **Mark as unread / Mark as read** menu: marking an old read row unread made Today grow from 4 to 5 via the new **Unread** section (heading `未读1`); promoting it into the main list kept the count at 5; removing it moved it back into Unread (still 5); marking it read returned Today to 4.
- DSH 0.3.0-rc.4 does not expose an official slot for a fourth column. Vice Timeline renders from `shell.overlay` and bridges the gap using these host markup details:
  - the parent of `[data-shell-overlay]` is the AppFrame;
  - `[data-sidebar-workspace-header]` resolves up to the AppFrame's direct sidebar-column child;
  - that column's `nextElementSibling` is the center column; the plugin temporarily adds `margin-left` and restores it on teardown;
  - the workspace header temporarily gets `padding-right` while the toggle is visible; the header's original inline value is restored when the plugin hides or unloads.
- If the expected host structure or metrics are absent, the column stays hidden and the center column is left untouched. A future AppFrame change may require updating this bridge.
- Currently verified on Windows Desktop only. The layout is not pixel-tested on macOS vibrancy or in browser-only profiles.

## Scope and privacy

- Vice Timeline reads the Client's published session-list, workspace-list and session-status snapshots. It does not directly modify session logs, workspace data, or model requests. Its only direct write is the local view preference.
- The right-click actions come from DSH's native session menu and are executed by DSH itself when you choose them.
- The plugin opens or renames nothing on its own. In particular, the preview image in this repository is a design mock: it is not a screenshot of any real user's conversations, and all names, titles, messages, dates and activity indicators in it are invented.
- Excluded from the timeline: archived sessions, blank sessions that have not received a first message, subagent sessions, and side conversations.
- `updatedAt` is the field DSH uses for its native "recently updated" order: `max(createdAt, latest user prompt / steering time)`. A conversation with no new user prompt today stays out of Today even if an assistant or subagent was active after midnight. This is a deliberate definition of "today" using the available list metadata.
- A session without a workspace mapping falls back to the basename of its working directory; a session with neither is shown as "No workspace".

## Preview

The two images under `assets/` are static, fictional demonstrations of the interface:

- `assets/screenshot-1.png` — the full DSH window with eight fictional workspaces and the Today timeline beside them.
- `assets/screenshot-2.png` — the same view with the native session context menu opened on a timeline row.

They are illustrative only and are intentionally not based on any real account data.

## Development

```powershell
node --check client.js
node tests/logic.test.mjs
```

The test suite covers filtering, workspace labels, ordering, day boundaries, status precedence (including running subagents), per-day Today additions/removals (including stale-day reset), unread detection / unread-not-in-main selection, and preference storage.

## Files

- `client.js` — browser module containing the column, data selection and layout bridge.
- `index.js` — no-op Host half that lets the bundle mount.
- `cordis.patch.yml` — inserts the `vice-timeline` row.
- `locale/en.json`, `locale/zh.json` — Plugin Manager display metadata.
- `icon.svg` — plugin icon; `assets/icon-180.png` is the storefront raster.
- `screenshots.json` — storefront preview list.

## License

MIT
