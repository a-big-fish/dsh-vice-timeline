# Vice Timeline — DeepSeek Harness (DSH) sidebar plugin for recent conversations

[中文](README.zh.md) · [🌟 Star this project](https://github.com/a-big-fish/dsh-vice-timeline)

[![GitHub stars](https://img.shields.io/github/stars/a-big-fish/dsh-vice-timeline?style=social)](https://github.com/a-big-fish/dsh-vice-timeline)

**Vice Timeline is a free, open-source DeepSeek Harness (DSH) sidebar plugin that adds a cross-workspace recent-conversations timeline beside the native workspace sidebar.** Instead of expanding project after project to find the chat you were working on, you get a second column that lists recent DSH sessions from every workspace in one place, newest first, with **Today**, **All chats**, and a persistent **Unread** inbox.

It is built for people who use DSH across multiple repositories, projects, or clients, and for **overnight jobs, scheduled automation, and long-running agent tasks**. Unread conversations always stay in the Today view — even when the last prompt was yesterday or several days ago — in a separate Unread section below the main list. The plugin is local-first, needs no build step, does not replace the native sidebar, and never directly rewrites session logs.

![Vice Timeline DSH sidebar plugin showing cross-workspace recent conversations, Today and All chats tabs, and the separated Unread inbox](assets/screenshot-1.png)

> Illustrative preview only. The workspace names, conversation titles, timestamps, messages, and activity shown in the preview are fictional.

## Pain points it solves

- **Overnight jobs and multi-day automation tasks get buried.** A task that ran overnight, or an automated conversation from several days ago, is easy to lose when messages are split across many projects and workspaces. The persistent **Unread** inbox keeps every unread conversation in Today regardless of its age — yesterday, last week, or longer — so nothing is missed just because the calendar changed.
- **The message list is scattered across too many workspaces.** The native project tree is ideal for organizing work, but not for answering “which conversation was I just working on?” Vice Timeline adds a time-ordered view across all workspaces, so you do not have to remember which project a chat belongs to.
- **“Today” does not always mean “needs attention.”** An unread conversation from a previous day would otherwise disappear from Today. Vice Timeline separates it into an always-visible Unread section in the Today view, while keeping the main Today list honest about which conversations happened today.
- **You want to plan the day’s focus.** In **All chats** you can move an older read conversation into **Today** with a confirmed **Add to Today** action, or move a conversation out of the main list with **Remove from Today**. Changes are reversible and last for the current local day only.

## Features

- **A second persistent column**, 300px wide by default, beside the unlocked native sidebar. The main conversation area makes room for it; the native project tree is not replaced.
- **Today / All chats** in that order, each with a live count:
  - **Today** shows the main list: conversations whose latest user prompt falls on the local calendar day, newest first. Unread conversations that are not in this list are still shown in the separate **Unread** section described below.
  - **All chats** shows all openable conversations, newest first. Pinned sessions are not moved out of time order.
- **Today controls with confirmation**: in **All chats**, rows not currently in Today have an **Add to Today** side button; once included, the same button becomes **Remove from Today**. In **Today**, main-list rows have **Remove from Today**, while rows that are only in Unread have **Add to Today** to promote them into the main list. A first click never changes the list: it opens an inline **Confirm / Cancel** step (focus moves to the Confirm button). Clicking **Confirm** applies the change; **Cancel**, Escape, clicking outside, switching tabs, or collapsing the timeline dismisses it. Removing a natural Today row hides it from Today while keeping it in All chats, where it can be added back. Added rows stay in the normal newest-first order rather than being pinned. Overrides are stored for the current local date only and reset automatically on the next day.
- **Unread inbox that always stays in Today**: every unread conversation — completed-unread, failed-unread, or manually marked unread from DSH's native menu — is always present in the Today view. Any unread conversation not already in the main Today list appears in a separate **Unread** section below it, with a live count. The section is spaced at least three conversation-row heights (180px) below the main list, so it is visually clear that it is a separate inbox rather than another Today row. Unread rows can be promoted into the main list with **Add to Today**; removing an unread row from the main list moves it down into Unread instead of hiding it. Once marked read, it leaves Today unless it is a natural or manually added Today row. The **Today** tab count includes both the main list and the Unread section. The section is derived live from DSH's session status, so marking a chat unread/read from the native menu updates it immediately.
- **Workspace label inside each title block**: a small folder tag sits above the title, so mixed-project rows remain easy to identify. Long names are ellipsized with the full name on hover.
- **Native right-click session menu**: right-click a row (or press the Context Menu key / Shift+F10) to use DSH's own session actions. The menu includes **Mark as unread / Mark as read** and **Rename**, plus the native pin, fork, Copy Session ID, open-in-app, and archive actions. The rename dialog and read state are the official DSH ones.
- **Two ways to collapse**: click the far-right toggle in the native workspace header row, or click the Vice Timeline title block itself. The far-right control stays available to expand again; keyboard focus moves to it when the title is used. The native search, view-options, and add-workspace icons keep their styles and spacing; the row simply makes a 32px slot for the toggle.
- **Automatic space handling**: when the native sidebar search opens, the sidebar collapses to its rail, the center column would get less than about 420px, or **DSH's right-hand window is open** (the third AppFrame column; `data-rightbar-collapsed` is absent), the timeline automatically collapses and yields its width. Its expand toggle stays visible in the workspace header, so you can expand it manually while the right-hand window is still open; clicking it again collapses the timeline back. Closing the right-hand window reopens the timeline automatically. This automatic collapse does not overwrite the saved manual-collapse preference.
- **Preference memory**: Today / All, collapsed state, and today-only additions/removals live in browser `localStorage`.
- **Theme-aware styling**: colors come from DSH's theme tokens, with light/dark and reduced-motion support.
- **Status at a glance**: running (including a running direct subagent), waiting interaction, completed-unread, and failed states use both a colored dot and a neutral label. The active conversation is highlighted only while a conversation view is active.
- **Loading state**: before the session and workspace lists arrive, counts show `…` and the column says it is loading instead of claiming there are no conversations.

## Who it is for

Vice Timeline is for DeepSeek Harness users who work in more than one workspace, switch between repositories or clients, run scheduled or overnight automation, or return to DSH after several days and need to find unread follow-ups. It complements the native sidebar rather than replacing it.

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

## FAQ

### What is Vice Timeline?

Vice Timeline is a free, open-source sidebar plugin for DeepSeek Harness (DSH). It adds a second, time-ordered column that lists recent conversations across every workspace, with Today, All chats, and a persistent Unread inbox. It is a sidebar view for the existing DSH app, not a separate chat application.

### How is Vice Timeline different from DSH's native workspace sidebar?

The native sidebar organizes conversations by workspace. Vice Timeline keeps that project tree untouched and adds a cross-workspace recent-conversations timeline beside it. Rows show a workspace label, status, and time; DSH's native session actions remain available from the right-click menu.

### Do unread conversations disappear when they are not from today?

No. Unread conversations always stay in the Today view. Any unread session that is not in the main Today list appears in a separate **Unread** section below it, with its own count included in the Today tab. Unread conversations from yesterday or several days ago are still there.

### Can an overnight job or a multi-day automation conversation still be found?

Yes. If the conversation is unread, it remains in the Unread inbox in Today regardless of how old its last prompt is. This is the main workflow the Unread section was designed for: overnight runs, scheduled automation, and long-running agent tasks that are easy to lose across many projects and workspaces.

### Can I add a conversation to Today or remove one from Today?

Yes. In **All chats**, rows not in Today have **Add to Today**; main-list rows have **Remove from Today**. Both actions require an extra **Confirm** click and can be cancelled. Today additions and removals apply only to the current local calendar day. Removing an unread conversation from the main list moves it into the Unread section; it does not leave the Today view.

### Does Vice Timeline modify or upload my conversations?

Vice Timeline does not directly modify session logs, workspace data, or model requests, and it adds no backend service. It reads the Client's published session-list, workspace-list, and session-status snapshots. Its only direct writes are browser view preferences in `localStorage`. Rename, mark read/unread, pin, fork, archive, and other right-click actions come from DSH's native session menu and are executed by DSH itself.

### Which DSH versions and platforms are supported?

The declared engine range is `>=0.3.0-rc.4 <0.5.0-0`. It is verified on **DSH 0.3.0-rc.4 on Windows Desktop** and **DSH 0.4.0-rc.1 with the Windows Web profile**, where it needs no build step. The layout bridge follows the 0.3.0-rc.4 / 0.4.0-rc.1 shell DOM and hides safely if that structure is not found. macOS and narrow/mobile layouts have not been pixel-tested.

## Compatibility

- Declared range: `>=0.3.0-rc.4 <0.5.0-0`.
- Verified on **DSH 0.3.0-rc.4, Windows Desktop**: bundle load and client-slot activation, column/center measurements, Today and All counts and live updates, tab switching, title and button collapse plus restore, preference persistence, native search hide/restore, right-click menu content, workspace-label resolution, sidebar drag-handle hit testing, and the full Today override round-trip with confirmation: request add (count and storage unchanged) → cancel → request add → Confirm → persisted → request remove → cancel → request remove → Confirm → natural Today remove/restore with Confirm → restore baseline. Also verified via the native **Mark as unread / Mark as read** menu: marking an old read row unread made Today grow from 4 to 5 via the new **Unread** section; promoting it into the main list kept the count at 5; removing it moved it back into Unread (still 5); marking it read returned Today to 4.
- Verified on **DSH 0.4.0-rc.1, Windows Web profile** (bundled Node 24.22.3 runtime; headless Chromium at 1700×1000): installed `dsh-vice-timeline` 1.4.0 from the GitHub archive at commit `13ce118`, confirmed the second column rendered with `margin-left: 300px` and header `padding-right: 33px`, the toggle collapsed (releasing both values) and expanded it again, Today/All tabs showed `Today 1 / All chats 38` and switched correctly, and the native right-click menu opened with Pin, Rename, Mark as unread, Fork, Copy Session ID, Open in app, and Archive. Disabling the plugin removed the column and toggle and restored the center's `margin-left` and the sidebar header's `padding-right` to empty inline values.
- DSH 0.3.0-rc.4 and 0.4.0-rc.1 do not expose an official slot for a fourth column. Vice Timeline renders from `shell.overlay` and bridges the gap using these host markup details:
  - the parent of `[data-shell-overlay]` is the AppFrame;
  - `[data-sidebar-workspace-header]` resolves up to the AppFrame's direct sidebar-column child;
  - that column's `nextElementSibling` is the center column; the plugin temporarily adds `margin-left` and restores it on teardown;
  - the workspace header temporarily gets `padding-right` while the toggle is visible; the header's original inline value is restored when the plugin hides or unloads.
- If the expected host structure or metrics are absent, the column stays hidden and the center column is left untouched. A future AppFrame change may require updating this bridge.
- Verified on Windows: DSH Desktop 0.3.0-rc.4 and the DSH Web profile UI 0.4.0-rc.1. The layout is not pixel-tested on macOS vibrancy, narrow window widths, or mobile layouts.

## Scope and privacy

- Vice Timeline reads the Client's published session-list, workspace-list, and session-status snapshots. It does not directly modify session logs, workspace data, or model requests. Its only direct write is local view preference data in browser storage.
- The right-click actions come from DSH's native session menu and are executed by DSH itself when you choose them.
- The plugin opens or renames nothing on its own. In particular, the preview image in this repository is a design mock: it is not a screenshot of any real user's conversations, and all names, titles, messages, dates, and activity indicators in it are invented.
- Excluded from the timeline: archived sessions, blank sessions that have not received a first message, subagent sessions, and side conversations.
- `updatedAt` is the field DSH uses for its native "recently updated" order: `max(createdAt, latest user prompt / steering time)`. A conversation with no new user prompt today stays out of the main Today list even if an assistant or subagent was active after midnight, unless it is unread (then it appears in the Unread section) or manually added. This is a deliberate definition using the available list metadata.
- A session without a workspace mapping falls back to the basename of its working directory; a session with neither is shown as "No workspace".

## Preview

The two images under `assets/` are static, fictional demonstrations of the interface:

- `assets/screenshot-1.png` — the full DSH window with fictional workspaces, the Today main list, and the separated **Unread** section below it (with an older unread conversation and its **Add to Today** side button).
- `assets/screenshot-2.png` — the same view with the native session context menu opened on a timeline row.

They are illustrative only and are intentionally not based on any real account data.

## Listing authorization

This project authorizes [DSH Plugin](https://dsh-plugin.org/) to list this repository and display this plugin's information on that site.

本项目授权 [DSH Plugin](https://dsh-plugin.org/) 收录本仓库，并在该站展示插件信息。

## Development

```powershell
node --check client.js
node tests/logic.test.mjs
```

The test suite covers filtering, workspace labels, ordering, day boundaries, status precedence (including running subagents), per-day Today additions/removals (including stale-day reset), unread detection / unread-not-in-main selection, and preference storage.

## Files

- `client.js` — browser module containing the column, data selection, and layout bridge.
- `index.js` — no-op Host half that lets the bundle mount.
- `cordis.patch.yml` — inserts the `vice-timeline` row.
- `locale/en.json`, `locale/zh.json` — Plugin Manager display metadata.
- `icon.svg` — plugin icon; `assets/icon-180.png` is the storefront raster.
- `screenshots.json` — storefront preview list.

## ⭐ Support Vice Timeline

If Vice Timeline is useful, please [give it a star on GitHub](https://github.com/a-big-fish/dsh-vice-timeline). A star helps more people discover this DeepSeek Harness sidebar plugin and its cross-workspace conversation timeline.

## License

MIT
