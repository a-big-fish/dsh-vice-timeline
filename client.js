window.__ModuleLoader__.load({
  id: 'dsh-vice-timeline',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const NS = 'dsh-vice-timeline';
    const STORAGE_KEY = 'dsh.vice-timeline.preferences.v1';
    const TIMELINE_WIDTH = 300;
    const MIN_CENTER_WIDTH = 420;
    const SIDEBAR_WIDE_MIN = 240;
    const HEADER_TOGGLE_RESERVE = 33;
    const zh = {
      'title': 'Vice Timeline',
      'mode.aria': '对话范围',
      'tab.today': '今日对话',
      'tab.all': '所有对话',
      'tabs.hint': '按最近一次用户提问时间倒序',
      'loading': '正在加载对话…',
      'empty.today': '今天还没有对话',
      'empty.all': '还没有对话',
      'empty.today.hint': '以前项目的对话还在「所有对话」里',
      'empty.action': '查看所有对话',
      'today.add': '添加到今日对话',
      'today.remove': '移出今日对话',
      'today.add.title': '在「今日对话」中显示这个会话（仅今天有效）',
      'today.remove.title': '从「今日对话」中移出这个会话（仅今天有效，仍保留在「所有对话」）',
      'today.confirm.add': '确认添加',
      'today.confirm.remove': '确认移出',
      'today.cancel': '取消',
      'today.confirm.hint': '再次确认后才会生效',
      'unread.title': '未读',
      'unread.hint': '未读会话始终保留在今日对话中',
      'toggle.hide': '隐藏时间线',
      'toggle.show': '展开时间线',
      'heading.collapse': '点击收起 Vice Timeline',
      'status.running': '运行中',
      'status.waitingApproval': '等待批准',
      'status.waitingPlan': '等待审阅计划',
      'status.waitingAnswer': '等待回答',
      'status.unread': '已完成，未查看',
      'status.failed': '运行失败',
      'time.yesterday': '昨天',
      'workspace.none': '未归属工作区',
    };
    const en = {
      'title': 'Vice Timeline',
      'mode.aria': 'Conversation range',
      'tab.today': 'Today',
      'tab.all': 'All chats',
      'tabs.hint': 'Newest user prompt first',
      'loading': 'Loading conversations…',
      'empty.today': 'No chats today',
      'empty.all': 'No chats yet',
      'empty.today.hint': 'Conversations from earlier projects are in All chats',
      'empty.action': 'View all chats',
      'today.add': 'Add to Today',
      'today.remove': 'Remove',
      'today.add.title': 'Show this chat in Today for the rest of the day',
      'today.remove.title': 'Hide this chat from Today for the rest of the day; it stays in All chats',
      'today.confirm.add': 'Confirm',
      'today.confirm.remove': 'Confirm',
      'today.cancel': 'Cancel',
      'today.confirm.hint': 'Confirm to apply this change',
      'unread.title': 'Unread',
      'unread.hint': 'Unread conversations always stay in Today',
      'toggle.hide': 'Hide timeline',
      'toggle.show': 'Show timeline',
      'heading.collapse': 'Collapse Vice Timeline',
      'status.running': 'Running',
      'status.waitingApproval': 'Waiting for approval',
      'status.waitingPlan': 'Waiting for plan review',
      'status.waitingAnswer': 'Waiting for an answer',
      'status.unread': 'Finished, unread',
      'status.failed': 'Failed',
      'time.yesterday': 'Yesterday',
      'workspace.none': 'No workspace',
    };

    const CSS = `
.dsct-root {
  position: absolute;
  z-index: 1;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  overflow: hidden;
  padding-left: 4px;
  background: var(--dsw-specific-sidebar-fill, var(--dsw-alias-bg-base));
  border-right: 0.5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  letter-spacing: normal;
  text-align: left;
  pointer-events: none;
}
.dsct-root *,
.dsct-toggle,
.dsct-toggle * {
  box-sizing: border-box;
}
.dsct-header {
  flex: none;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 12px 12px;
  pointer-events: auto;
}
.dsct-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 24px;
  width: fit-content;
  max-width: 100%;
  margin: -2px -4px;
  padding: 2px 4px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease;
}
.dsct-heading:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.dsct-heading:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-heading-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--dsw-alias-brand-primary);
}
.dsct-title {
  margin: 0;
  font-size: 14px;
  font-weight: 600;
  line-height: 20px;
  color: var(--dsw-alias-label-primary);
}
.dsct-tabs {
  display: flex;
  gap: 2px;
  padding: 2px;
  border-radius: var(--dsw-radius-md, 10px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.dsct-tab {
  flex: 1 1 0;
  min-width: 0;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 0 8px;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease, box-shadow 120ms ease;
}
.dsct-tab:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.dsct-tab[aria-pressed="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-1);
  box-shadow: 0 0 0 0.5px var(--dsw-alias-border-l1), 0 1px 2px color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
}
.dsct-tab:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 16px;
  padding: 0 5px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 600;
  line-height: 16px;
  font-variant-numeric: tabular-nums;
}
.dsct-tab[aria-pressed="true"] .dsct-count {
  color: var(--dsw-alias-brand-primary);
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 12%, transparent);
}
.dsct-body {
  flex: 1;
  min-height: 0;
  overflow-x: hidden;
  overflow-y: auto;
  padding: 2px 8px 14px;
  pointer-events: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-border-l1) transparent;
  overscroll-behavior: contain;
}
.dsct-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.dsct-section-heading {
  display: flex;
  align-items: center;
  gap: 6px;
  /* Keep the Unread inbox at least three conversation rows below the main list. */
  margin: 180px 0 4px;
  padding: 12px 10px 4px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  line-height: 16px;
}
.dsct-section-heading--top {
  margin-top: 2px;
  padding-top: 6px;
  border-top: 0;
}
.dsct-section-heading::before {
  content: "";
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}
.dsct-section-count {
  margin-left: auto;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.dsct-list-item {
  position: relative;
  min-width: 0;
}
.dsct-list-item--action .dsct-row {
  padding-right: 84px;
}
.dsct-list-item--confirm .dsct-row {
  padding-right: 102px;
}
.dsct-row {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 8px 10px 8px 9px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: background-color 120ms ease;
}
.dsct-row:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.dsct-row:active {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, transparent);
}
.dsct-row:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-row[data-current="true"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.dsct-row[data-current="true"]::before {
  content: "";
  position: absolute;
  left: 2px;
  top: 12px;
  bottom: 12px;
  width: 2px;
  border-radius: 999px;
  background: var(--dsw-alias-brand-primary);
}
.dsct-row[data-current="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
}
.dsct-row-action {
  position: absolute;
  right: 6px;
  top: 50%;
  z-index: 2;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 24px;
  max-width: 76px;
  padding: 0 6px;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}
.dsct-row-action:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  color: var(--dsw-alias-label-primary);
}
.dsct-row-action:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-row-action[data-today-action="add"] {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsct-row-action[data-today-action="add"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 16%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsct-row-confirm {
  position: absolute;
  right: 6px;
  top: 50%;
  z-index: 3;
  transform: translateY(-50%);
  display: inline-flex;
  align-items: center;
  gap: 4px;
}
.dsct-row-confirm-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  height: 24px;
  max-width: 76px;
  padding: 0 6px;
  overflow: hidden;
  border: 0;
  border-radius: 6px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
  font: inherit;
  font-size: 10px;
  font-weight: 500;
  line-height: 16px;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  transition: background-color 120ms ease, color 120ms ease;
}
.dsct-row-confirm-btn:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
  color: var(--dsw-alias-label-primary);
}
.dsct-row-confirm-btn:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-row-confirm-btn--primary {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 14%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-weight: 600;
}
.dsct-row-confirm-btn--primary:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 22%, transparent);
  color: var(--dsw-alias-brand-primary);
}
.dsct-row-top {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
}
.dsct-dot-slot {
  flex: none;
  width: 8px;
  height: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
.dsct-dot {
  display: block;
  width: 6px;
  height: 6px;
  border-radius: 50%;
}
.dsct-dot--running {
  background: var(--dsw-alias-brand-primary);
  animation: dsct-pulse 1.7s ease-in-out infinite;
}
.dsct-dot--warn {
  background: var(--dsw-alias-state-warn-primary);
}
.dsct-dot--success {
  background: var(--dsw-alias-state-success-primary);
}
.dsct-dot--error {
  background: var(--dsw-alias-state-error-primary);
}
.dsct-row-title {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsct-row[data-current="true"] .dsct-row-title {
  font-weight: 600;
}
.dsct-row-time {
  flex: none;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 20px;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}
.dsct-row-meta {
  display: flex;
  align-items: center;
  gap: 6px;
  min-width: 0;
  padding-left: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}
.dsct-row-workspace {
  flex: 0 1 auto;
  max-width: 100%;
  min-width: 0;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  overflow: hidden;
  white-space: nowrap;
  height: 17px;
  padding: 0 5px;
  border-radius: 4px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
  font-size: 10px;
  font-weight: 500;
  line-height: 17px;
}
.dsct-row-workspace-icon {
  flex: none;
  display: inline-flex;
  align-items: center;
  color: inherit;
}
.dsct-row-workspace-text {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.dsct-row-state {
  flex: none;
  margin-left: auto;
  font-weight: 500;
  white-space: nowrap;
  color: inherit;
}
.dsct-row:hover .dsct-row-time,
.dsct-row:hover .dsct-row-meta,
.dsct-row:hover .dsct-row-workspace,
.dsct-row[data-current="true"] .dsct-row-time,
.dsct-row[data-current="true"] .dsct-row-meta,
.dsct-row[data-current="true"] .dsct-row-workspace {
  color: var(--dsw-alias-label-primary);
}
.dsct-row:hover .dsct-row-workspace,
.dsct-row[data-current="true"] .dsct-row-workspace {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.dsct-empty {
  flex: 1;
  min-height: 180px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 24px 16px 48px;
  text-align: center;
  pointer-events: auto;
}
.dsct-empty-icon {
  display: inline-flex;
  color: var(--dsw-alias-label-secondary);
  opacity: 0.65;
}
.dsct-empty-title {
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 500;
  line-height: 20px;
}
.dsct-empty-hint {
  max-width: 210px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.dsct-empty-action {
  margin-top: 2px;
  padding: 4px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dsw-alias-brand-primary);
  font: inherit;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  cursor: pointer;
}
.dsct-empty-action:hover {
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent);
}
.dsct-empty-action:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
.dsct-toggle {
  position: absolute;
  z-index: 2;
  width: 28px;
  height: 28px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  cursor: pointer;
  pointer-events: auto;
  transition: background-color 120ms ease, color 120ms ease;
}
.dsct-toggle:hover {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
}
.dsct-toggle[aria-expanded="true"] {
  color: var(--dsw-alias-label-primary);
}
.dsct-toggle:focus-visible {
  outline: 2px solid var(--dsw-alias-brand-primary);
  outline-offset: -2px;
}
@keyframes dsct-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
@media (prefers-reduced-motion: reduce) {
  .dsct-tab, .dsct-row, .dsct-row-action, .dsct-row-confirm-btn, .dsct-toggle, .dsct-heading { transition: none; }
  .dsct-dot--running { animation: none; }
}
`;

    function localDayKey(value) {
      const date = new Date(value);
      return date.getFullYear() + '-' + pad2(date.getMonth() + 1) + '-' + pad2(date.getDate());
    }

    function normalizeIdList(value) {
      if (!Array.isArray(value)) return [];
      return [...new Set(value.filter((id) => typeof id === 'string'))];
    }

    function readPrefs(nowValue) {
      const todayKey = localDayKey(typeof nowValue === 'number' ? nowValue : Date.now());
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        const saved = raw ? JSON.parse(raw) : null;
        const sameDay = !!saved && saved.todayKey === todayKey;
        return {
          mode: saved && saved.mode === 'all' ? 'all' : 'today',
          collapsed: !!(saved && saved.collapsed === true),
          todayKey,
          todayAdds: sameDay ? normalizeIdList(saved.todayAdds) : [],
          todayRemovals: sameDay ? normalizeIdList(saved.todayRemovals) : [],
        };
      } catch (error) {
        return { mode: 'today', collapsed: false, todayKey, todayAdds: [], todayRemovals: [] };
      }
    }

    function writePrefs(prefs) {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
      } catch (error) {
        // Preferences are a convenience; the timeline still works without storage.
      }
    }

    function selectTodayRows(allRows, bounds, prefs, dayKey) {
      const key = dayKey || localDayKey(bounds.now);
      const sameDay = !!prefs && prefs.todayKey === key;
      const added = sameDay && Array.isArray(prefs.todayAdds) ? new Set(prefs.todayAdds) : new Set();
      const removed = sameDay && Array.isArray(prefs.todayRemovals) ? new Set(prefs.todayRemovals) : new Set();
      return allRows.filter((row) => {
        if (added.has(row.id)) return true;
        if (removed.has(row.id)) return false;
        return row.updatedAt >= bounds.todayStart && row.updatedAt < bounds.tomorrowStart;
      });
    }

    function isUnreadStatus(status) {
      return !!(status && (status.completionUnread || status.completionFailed));
    }

    function unreadRowsOutside(allRows, todayIds, statuses) {
      if (!statuses || typeof statuses.get !== 'function') return [];
      return allRows.filter((row) => !todayIds.has(row.id) && isUnreadStatus(statuses.get(row.id)));
    }

    function basename(path) {
      if (typeof path !== 'string') return '';
      const trimmed = path.replace(/[\\/]+$/, '');
      if (trimmed === '') return '';
      const parts = trimmed.split(/[\\/]/);
      return parts[parts.length - 1] || '';
    }

    function workspaceLabel(workspace) {
      if (!workspace) return '';
      const title = typeof workspace.title === 'string' ? workspace.title.trim() : '';
      if (title !== '' && title !== workspace.path) return title;
      return basename(workspace.path) || title;
    }

    function deriveRows(list, workspaces, archivedIds) {
      if (!list || !Array.isArray(list.ids) || !list.byId) return [];
      const archived = new Set(Array.isArray(archivedIds) ? archivedIds : []);
      const workspaceBySession = new Map();
      for (const workspace of Array.isArray(workspaces) ? workspaces : []) {
        const label = workspaceLabel(workspace);
        if (!label || !Array.isArray(workspace.sessionIds)) continue;
        for (const sessionId of workspace.sessionIds) {
          if (!workspaceBySession.has(sessionId)) workspaceBySession.set(sessionId, label);
        }
      }
      const rows = [];
      for (const id of list.ids) {
        const summary = list.byId[id];
        if (!summary || summary.blank) continue;
        if (summary.origin === 'subagent' || summary.origin === 'side') continue;
        if (archived.has(id)) continue;
        if (!(typeof summary.updatedAt === 'number' && summary.updatedAt > 0)) continue;
        const storedTitle = typeof summary.title === 'string' ? summary.title.trim() : '';
        const title = storedTitle || summary.displayTitle || id;
        rows.push({
          id,
          title,
          storedTitle,
          updatedAt: summary.updatedAt,
          workspace: workspaceBySession.get(id) || basename(summary.cwd) || '',
          summary,
        });
      }
      rows.sort((left, right) => (right.updatedAt - left.updatedAt)
        || (left.id < right.id ? -1 : left.id > right.id ? 1 : 0));
      return rows;
    }

    function currentRowSessionId(list) {
      if (!list || !list.byId) return undefined;
      let current;
      for (const id of Object.keys(list.byId)) {
        const summary = list.byId[id];
        if (summary && summary.retainedBy && summary.retainedBy.mainView > 0) {
          current = summary;
          break;
        }
      }
      const seen = new Set();
      while (current && (current.origin === 'subagent' || current.origin === 'side')
        && current.parentId !== undefined && !seen.has(current.id)) {
        seen.add(current.id);
        current = list.byId[current.parentId];
      }
      return current ? current.id : undefined;
    }

    function dayBounds(now) {
      const date = new Date(now);
      const year = date.getFullYear();
      const month = date.getMonth();
      const day = date.getDate();
      return {
        now,
        todayStart: new Date(year, month, day).getTime(),
        tomorrowStart: new Date(year, month, day + 1).getTime(),
        yesterdayStart: new Date(year, month, day - 1).getTime(),
      };
    }

    function pad2(value) {
      return String(value).padStart(2, '0');
    }

    function formatRowTime(updatedAt, bounds, t) {
      const date = new Date(updatedAt);
      const clock = pad2(date.getHours()) + ':' + pad2(date.getMinutes());
      if (updatedAt >= bounds.todayStart) return clock;
      if (updatedAt >= bounds.yesterdayStart) return t('time.yesterday') + ' ' + clock;
      if (date.getFullYear() === new Date(bounds.now).getFullYear()) {
        return (date.getMonth() + 1) + '/' + date.getDate();
      }
      return date.getFullYear() + '/' + (date.getMonth() + 1) + '/' + date.getDate();
    }

    function statusOf(summary, statuses, list) {
      const status = statuses && typeof statuses.get === 'function' ? statuses.get(summary.id) : undefined;
      const kind = status && status.pendingInteraction && status.pendingInteraction.kind;
      if (kind === 'approval') return { tone: 'warn', key: 'status.waitingApproval' };
      if (kind === 'plan-review') return { tone: 'warn', key: 'status.waitingPlan' };
      if (kind === 'question') return { tone: 'warn', key: 'status.waitingAnswer' };
      if ((status && status.running) || summary.running) return { tone: 'running', key: 'status.running' };
      // Native rows count a running direct subagent as the parent still working.
      const childCatalog = list && list.projectionsBySession && list.projectionsBySession[summary.id]
        && list.projectionsBySession[summary.id].values
        ? list.projectionsBySession[summary.id].values.subagentCatalog
        : undefined;
      if (Array.isArray(childCatalog)) {
        for (const child of childCatalog) {
          const childStatus = statuses && typeof statuses.get === 'function' ? statuses.get(child.id) : undefined;
          const childRunning = childStatus ? childStatus.running : undefined;
          if ((childRunning ?? (list.byId && list.byId[child.id] ? list.byId[child.id].running : undefined)) === true) {
            return { tone: 'running', key: 'status.running' };
          }
        }
      }
      if (status && status.completionFailed) return { tone: 'error', key: 'status.failed' };
      if (status && status.completionUnread) return { tone: 'success', key: 'status.unread' };
      return undefined;
    }

    const EMPTY_LAYOUT = Object.freeze({
      top: 0,
      left: 0,
      height: 0,
      width: TIMELINE_WIDTH,
      canShow: false,
      rightbarOpen: false,
      toggleVisible: false,
      toggleLeft: 0,
      toggleTop: 0,
      center: null,
      header: null,
    });

    function sameLayout(left, right) {
      if (left === right) return true;
      return left.top === right.top
        && left.left === right.left
        && left.height === right.height
        && left.width === right.width
        && left.canShow === right.canShow
        && left.rightbarOpen === right.rightbarOpen
        && left.toggleVisible === right.toggleVisible
        && left.toggleLeft === right.toggleLeft
        && left.toggleTop === right.toggleTop
        && left.center === right.center
        && left.header === right.header;
    }

    function TimelineGlyph({ size = 16 }) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        'aria-hidden': 'true', focusable: 'false',
      },
      h('path', { d: 'M3 3.5v9', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
      h('circle', { cx: 3, cy: 5, r: 1.35, fill: 'currentColor' }),
      h('circle', { cx: 3, cy: 10.6, r: 1.35, fill: 'currentColor' }),
      h('path', { d: 'M6.5 5h6.3M6.5 10.6h4.4', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }));
    }

    function CollapseGlyph({ collapsed = false, size = 16 }) {
      const d = collapsed
        ? 'M8 3.5 12 8 8 12.5M4 3.5 8 8 4 12.5'
        : 'M8 3.5 4 8 8 12.5M12 3.5 8 8 12 12.5';
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none',
        'aria-hidden': 'true', focusable: 'false',
      }, h('path', {
        d, stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round',
      }));
    }

    function WorkspaceGlyph() {
      return h('svg', {
        width: 10, height: 10, viewBox: '0 0 12 12', fill: 'none',
        'aria-hidden': 'true', focusable: 'false',
      }, h('path', {
        d: 'M1.5 3.4c0-.5.4-.9.9-.9h2L5.5 3.7h4.1c.5 0 .9.4.9.9v4.1c0 .5-.4.9-.9.9H2.4a.9.9 0 0 1-.9-.9V3.4Z',
        stroke: 'currentColor', strokeWidth: 1.05, strokeLinejoin: 'round',
      }));
    }

    function TimelineRow({
      row, current, status, t, bounds, onOpen, getTriggerProps, inToday, todayPending,
      confirmRef, onRequestToday, onConfirmToday, onCancelToday,
    }) {
      const titleText = row.title + (row.workspace ? '\n' + row.workspace : '')
        + '\n' + new Date(row.updatedAt).toLocaleString()
        + (status ? ' · ' + t(status.key) : '');
      const workspaceText = row.workspace || t('workspace.none');
      const triggerProps = getTriggerProps({
        kind: 'session',
        value: { sessionId: row.id, displayTitle: row.storedTitle },
      });
      const todayActionLabel = inToday ? t('today.remove') : t('today.add');
      const todayActionTitle = inToday ? t('today.remove.title') : t('today.add.title');
      const pending = todayPending && todayPending.sessionId === row.id ? todayPending : null;
      const actionControl = pending
        ? h('span', {
          className: 'dsct-row-confirm',
          role: 'group',
          'aria-label': pending.action === 'add' ? t('today.add') : t('today.remove'),
        },
        h('button', {
          ref: confirmRef,
          type: 'button',
          className: 'dsct-row-confirm-btn dsct-row-confirm-btn--primary',
          'data-today-confirm': pending.action,
          title: t('today.confirm.hint'),
          'aria-label': t(pending.action === 'add' ? 'today.confirm.add' : 'today.confirm.remove') + ': ' + row.title,
          onClick: () => { onConfirmToday(row.id, pending.action); },
        }, t(pending.action === 'add' ? 'today.confirm.add' : 'today.confirm.remove')),
        h('button', {
          type: 'button',
          className: 'dsct-row-confirm-btn',
          'data-today-cancel': '',
          title: t('today.cancel'),
          'aria-label': t('today.cancel') + ': ' + row.title,
          onClick: () => { onCancelToday(row.id); },
        }, t('today.cancel')))
        : h('button', {
          type: 'button',
          className: 'dsct-row-action',
          'data-today-action': inToday ? 'remove' : 'add',
          'data-today-for': row.id,
          title: todayActionTitle,
          'aria-label': todayActionLabel + ': ' + row.title,
          onClick: () => { onRequestToday(row.id, inToday); },
          ...triggerProps,
        }, todayActionLabel);
      return h('li', {
        className: 'dsct-list-item dsct-list-item--action' + (pending ? ' dsct-list-item--confirm' : ''),
      },
        h('button', {
          type: 'button',
          className: 'dsct-row',
          'data-current': current ? 'true' : undefined,
          'data-session-id': row.id,
          'aria-current': current ? 'true' : undefined,
          title: titleText,
          onClick: () => { onOpen(row.id); },
          ...triggerProps,
        },
        h('span', { className: 'dsct-row-meta' },
          h('span', { className: 'dsct-row-workspace', title: workspaceText },
            h('span', { className: 'dsct-row-workspace-icon' }, h(WorkspaceGlyph)),
            h('span', { className: 'dsct-row-workspace-text' }, workspaceText)),
          status ? h('span', { className: 'dsct-row-state dsct-row-state--' + status.tone }, t(status.key)) : null),
        h('span', { className: 'dsct-row-top' },
          h('span', { className: 'dsct-dot-slot' },
            status ? h('span', { className: 'dsct-dot dsct-dot--' + status.tone, 'aria-hidden': 'true' }) : null),
          h('span', { className: 'dsct-row-title' }, row.title),
          h('span', { className: 'dsct-row-time' }, formatRowTime(row.updatedAt, bounds, t)))),
        actionControl);
    }

    function EmptyTimeline({ mode, t, onShowAll }) {
      const isToday = mode === 'today';
      return h('div', { className: 'dsct-empty' },
        h('span', { className: 'dsct-empty-icon' }, h(TimelineGlyph, { size: 28 })),
        h('div', { className: 'dsct-empty-title' }, t(isToday ? 'empty.today' : 'empty.all')),
        isToday ? h('div', { className: 'dsct-empty-hint' }, t('empty.today.hint')) : null,
        isToday ? h('button', {
          type: 'button', className: 'dsct-empty-action', onClick: onShowAll,
        }, t('empty.action')) : null);
    }

    function ConversationTimelineDock(props) {
      const {
        useSessions, useWorkspaces, useSessionStatus, usePanelInfo, useContextMenu, openSession,
      } = props;
      const t = typeof props.t === 'function' ? props.t : (key) => en[key] || key;
      const getTriggerProps = useContextMenu().getTriggerProps;
      const list = useSessions((state) => state);
      const sessionsPhase = useSessions((state) => state.phase);
      const workspaces = useWorkspaces((state) => state.items);
      const archivedIds = useWorkspaces((state) => state.archivedSessionIds);
      const workspacesPhase = useWorkspaces((state) => state.phase);
      const statuses = useSessionStatus((state) => state);
      const panelActive = usePanelInfo((info) => info.activePanelId !== null);
      const [prefs, setPrefs] = React.useState(readPrefs);
      const [now, setNow] = React.useState(() => Date.now());
      const [layout, setLayout] = React.useState(EMPTY_LAYOUT);
      const [pendingToday, setPendingToday] = React.useState(null);
      const [rightbarOverride, setRightbarOverride] = React.useState(false);
      const markerRef = React.useRef(null);
      const toggleRef = React.useRef(null);
      const asideRef = React.useRef(null);
      const bodyRef = React.useRef(null);
      const focusModeRef = React.useRef(null);
      const focusToggleAfterCollapseRef = React.useRef(false);
      const confirmTodayRef = React.useRef(null);
      const refocusTodayRef = React.useRef(null);
      const todayKey = localDayKey(now);

      React.useEffect(() => { writePrefs(prefs); }, [prefs]);
      React.useEffect(() => {
        const timer = window.setInterval(() => { setNow(Date.now()); }, 30000);
        return () => { window.clearInterval(timer); };
      }, []);
      React.useEffect(() => {
        if (bodyRef.current) bodyRef.current.scrollTop = 0;
      }, [prefs.mode]);
      React.useEffect(() => {
        const wanted = focusModeRef.current;
        if (!wanted) return;
        focusModeRef.current = null;
        const root = asideRef.current;
        const button = root && root.querySelector('[data-dsct-tab="' + wanted + '"]');
        if (button) button.focus();
      }, [prefs.mode]);
      React.useEffect(() => {
        if (!prefs.collapsed || !focusToggleAfterCollapseRef.current) return;
        focusToggleAfterCollapseRef.current = false;
        if (toggleRef.current) toggleRef.current.focus();
      }, [prefs.collapsed]);
      React.useEffect(() => {
        if (prefs.todayKey === todayKey) return;
        setPrefs((previous) => (previous.todayKey === todayKey
          ? previous
          : { ...previous, todayKey, todayAdds: [], todayRemovals: [] }));
      }, [todayKey, prefs.todayKey]);
      React.useEffect(() => {
        if (pendingToday) {
          if (confirmTodayRef.current) confirmTodayRef.current.focus();
          return undefined;
        }
        const sessionId = refocusTodayRef.current;
        if (!sessionId) return undefined;
        refocusTodayRef.current = null;
        const root = asideRef.current;
        if (!root) return undefined;
        const action = Array.from(root.querySelectorAll('.dsct-row-action'))
          .find((button) => button.getAttribute('data-today-for') === sessionId);
        if (action) {
          action.focus();
        } else {
          const tab = root.querySelector('[data-dsct-tab="' + prefs.mode + '"]');
          if (tab) tab.focus();
        }
        return undefined;
      }, [pendingToday, prefs.todayAdds, prefs.todayRemovals, prefs.mode]);
      React.useEffect(() => {
        if (!pendingToday) return undefined;
        const onKeyDown = (event) => {
          if (event.key !== 'Escape') return;
          event.preventDefault();
          event.stopPropagation();
          refocusTodayRef.current = pendingToday.sessionId;
          setPendingToday(null);
        };
        document.addEventListener('keydown', onKeyDown, true);
        return () => document.removeEventListener('keydown', onKeyDown, true);
      }, [pendingToday]);
      React.useEffect(() => {
        if (!pendingToday) return undefined;
        const onPointerDown = (event) => {
          const target = event.target;
          if (target && target.closest && target.closest('.dsct-row-confirm')) return;
          setPendingToday(null);
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        return () => document.removeEventListener('pointerdown', onPointerDown, true);
      }, [pendingToday]);

      const setMode = (mode) => {
        setPrefs((previous) => (previous.mode === mode ? previous : { ...previous, mode }));
      };
      const toggleCollapsed = () => {
        if (layout.rightbarOpen) {
          if (prefs.collapsed) {
            setPrefs((previous) => ({ ...previous, collapsed: false }));
            setRightbarOverride(true);
          } else {
            setRightbarOverride((previous) => !previous);
          }
          return;
        }
        setPrefs((previous) => ({ ...previous, collapsed: !previous.collapsed }));
      };
      const collapseFromHeading = () => {
        focusToggleAfterCollapseRef.current = true;
        setPrefs((previous) => (previous.collapsed ? previous : { ...previous, collapsed: true }));
      };
      const freshTodayPrefs = (previous) => {
        const key = localDayKey(Date.now());
        return previous.todayKey === key
          ? previous
          : { ...previous, todayKey: key, todayAdds: [], todayRemovals: [] };
      };
      const addToToday = (sessionId) => {
        setPrefs((previous) => {
          const base = freshTodayPrefs(previous);
          const adds = Array.isArray(base.todayAdds) ? base.todayAdds : [];
          const removals = Array.isArray(base.todayRemovals) ? base.todayRemovals : [];
          return {
            ...base,
            todayAdds: adds.includes(sessionId) ? adds : [...adds, sessionId],
            todayRemovals: removals.filter((id) => id !== sessionId),
          };
        });
      };
      const removeFromToday = (sessionId) => {
        setPrefs((previous) => {
          const base = freshTodayPrefs(previous);
          const adds = Array.isArray(base.todayAdds) ? base.todayAdds : [];
          const removals = Array.isArray(base.todayRemovals) ? base.todayRemovals : [];
          return {
            ...base,
            todayAdds: adds.filter((id) => id !== sessionId),
            todayRemovals: removals.includes(sessionId) ? removals : [...removals, sessionId],
          };
        });
      };
      const requestTodayChange = (sessionId, inToday) => {
        setPendingToday({ sessionId, action: inToday ? 'remove' : 'add' });
      };
      const cancelTodayChange = (sessionId) => {
        refocusTodayRef.current = sessionId;
        setPendingToday(null);
      };
      const confirmTodayChange = (sessionId, action) => {
        refocusTodayRef.current = sessionId;
        setPendingToday(null);
        if (action === 'remove') removeFromToday(sessionId);
        else addToToday(sessionId);
      };
      const showAllFromEmpty = () => {
        focusModeRef.current = 'all';
        setMode('all');
      };

      const allRows = React.useMemo(
        () => deriveRows(list, workspaces, archivedIds),
        [list, workspaces, archivedIds],
      );
      const currentId = React.useMemo(
        () => (panelActive ? undefined : currentRowSessionId(list)),
        [list, panelActive],
      );
      const bounds = dayBounds(now);
      const todayRows = React.useMemo(
        () => selectTodayRows(allRows, bounds, prefs, todayKey),
        [
          allRows, bounds.todayStart, bounds.tomorrowStart, todayKey,
          prefs.todayKey, prefs.todayAdds, prefs.todayRemovals,
        ],
      );
      const todayIds = React.useMemo(() => new Set(todayRows.map((row) => row.id)), [todayRows]);
      const unreadExtraRows = React.useMemo(
        () => unreadRowsOutside(allRows, todayIds, statuses),
        [allRows, todayIds, statuses],
      );
      const todayViewCount = todayRows.length + unreadExtraRows.length;
      const rows = prefs.mode === 'today' ? todayRows : allRows;
      const autoCollapsed = layout.rightbarOpen && !rightbarOverride;
      const shown = layout.canShow && !prefs.collapsed && !autoCollapsed;
      const loading = sessionsPhase !== 'ready' || workspacesPhase !== 'ready';
      React.useEffect(() => {
        setPendingToday(null);
      }, [prefs.mode, shown]);
      React.useEffect(() => {
        setRightbarOverride(false);
      }, [layout.rightbarOpen]);

      // The shipped 0.3.0 shell has slots for three columns, not for a fourth.
      // This overlay-owned column measures the live sidebar and makes room by
      // adding a margin to the centre column; it restores that margin on
      // teardown. Nothing is changed when the expected host structure is absent.
      React.useLayoutEffect(() => {
        const marker = markerRef.current;
        if (!marker) return undefined;
        const layer = marker.closest('[data-shell-overlay]');
        const frame = layer && layer.parentElement;
        if (!layer || !frame) return undefined;

        let disposed = false;
        let scheduled = false;
        let sidebarObserver = null;
        let observedSidebar = null;
        let resizeObserver = null;
        let frameObserver = null;
        let toggleRetry = 0;
        let toggleRetries = 0;

        const schedule = () => {
          if (disposed || scheduled) return;
          scheduled = true;
          const run = () => {
            scheduled = false;
            if (!disposed) measure();
          };
          // Layout reads are cheap here and need to stay correct even while the
          // Electron window is occluded and timers/rAF are throttled.
          if (typeof queueMicrotask === 'function') queueMicrotask(run);
          else Promise.resolve().then(run);
        };

        const empty = () => {
          setLayout((previous) => (sameLayout(previous, EMPTY_LAYOUT) ? previous : EMPTY_LAYOUT));
        };

        const measure = () => {
          if (disposed) return;
          const header = frame.querySelector('[data-sidebar-workspace-header]');
          if (!header) {
            empty();
            return;
          }
          let sidebar = header;
          while (sidebar.parentElement && sidebar.parentElement !== frame) {
            sidebar = sidebar.parentElement;
          }
          if (sidebar.parentElement !== frame) {
            empty();
            return;
          }
          const center = sidebar.nextElementSibling;
          if (!center || typeof center.getBoundingClientRect !== 'function') {
            empty();
            return;
          }

          if (resizeObserver) {
            resizeObserver.observe(frame);
            resizeObserver.observe(sidebar);
            resizeObserver.observe(center);
            resizeObserver.observe(header);
          }
          if (sidebarObserver && observedSidebar !== sidebar) {
            sidebarObserver.disconnect();
            sidebarObserver.observe(sidebar, {
              childList: true,
              subtree: true,
              attributes: true,
              attributeFilter: ['aria-expanded'],
            });
            observedSidebar = sidebar;
          }

          const layerRect = layer.getBoundingClientRect();
          const sidebarRect = sidebar.getBoundingClientRect();
          const centerRect = center.getBoundingClientRect();
          const appliedMargin = Number.parseFloat(center.style.marginLeft) || 0;
          const baseCenterWidth = centerRect.width + appliedMargin;
          const drawer = frame.hasAttribute('data-sidebar-drawer');
          const searchButton = header.querySelector('button[aria-expanded]');
          const searchExpanded = !!searchButton && searchButton.getAttribute('aria-expanded') === 'true';
          // DSH's AppFrame has three tracks: sidebar | center | rightbar. With
          // the third (right-hand) window open, the component auto-collapses
          // the column while keeping its toggle available. The rightbar's
          // collapse attribute is the authoritative state: it returns when that
          // window closes.
          const rightbarOpen = !frame.hasAttribute('data-rightbar-collapsed');
          // While native sidebar search is open, tuck the timeline away and
          // release its space: the search field owns the whole sidebar header.
          const sidebarWide = sidebarRect.width >= SIDEBAR_WIDE_MIN && !drawer
            && !frame.hasAttribute('data-sidebar-collapsed') && !searchExpanded;
          const canShow = sidebarWide && baseCenterWidth >= TIMELINE_WIDTH + MIN_CENTER_WIDTH;
          let toggleVisible = false;
          let toggleLeft = 0;
          let toggleTop = 0;
          if (canShow && searchButton) {
            const headerRect = header.getBoundingClientRect();
            const candidateLeft = Math.round(headerRect.right - layerRect.left - HEADER_TOGGLE_RESERVE);
            const sidebarLeft = sidebarRect.left - layerRect.left;
            if (candidateLeft > sidebarLeft + 24) {
              toggleVisible = true;
              toggleLeft = candidateLeft;
              toggleTop = Math.round(headerRect.top - layerRect.top + (headerRect.height - 28) / 2);
            }
          }
          // Closing native search runs a 180ms header transition that moves the
          // search button. If it is still mid-flight, retry briefly so the
          // toggle does not stay hidden when the final geometry arrives.
          if (toggleRetry && (toggleVisible || !canShow)) {
            window.clearTimeout(toggleRetry);
            toggleRetry = 0;
          }
          if (canShow && !toggleVisible) {
            if (!toggleRetry && toggleRetries < 6) {
              toggleRetries += 1;
              toggleRetry = window.setTimeout(() => {
                toggleRetry = 0;
                schedule();
              }, 180);
            }
          } else {
            toggleRetries = 0;
          }

          const next = {
            top: Math.round(sidebarRect.top - layerRect.top),
            left: Math.round(sidebarRect.right - layerRect.left),
            height: Math.round(sidebarRect.height),
            width: TIMELINE_WIDTH,
            canShow,
            rightbarOpen,
            toggleVisible,
            toggleLeft,
            toggleTop,
            center,
            header,
          };
          setLayout((previous) => (sameLayout(previous, next) ? previous : next));
        };

        if (typeof ResizeObserver === 'function') {
          resizeObserver = new ResizeObserver(schedule);
          resizeObserver.observe(frame);
        }
        if (typeof MutationObserver === 'function') {
          frameObserver = new MutationObserver(schedule);
          frameObserver.observe(frame, {
            childList: true,
            attributes: true,
            attributeFilter: ['data-sidebar-drawer', 'data-sidebar-collapsed', 'data-rightbar-collapsed'],
          });
          sidebarObserver = new MutationObserver(schedule);
        }
        measure();

        return () => {
          disposed = true;
          if (resizeObserver) resizeObserver.disconnect();
          if (sidebarObserver) sidebarObserver.disconnect();
          if (frameObserver) frameObserver.disconnect();
          if (toggleRetry) window.clearTimeout(toggleRetry);
        };
      }, []);

      React.useLayoutEffect(() => {
        const center = layout.center;
        if (!center) return undefined;
        const previous = center.style.marginLeft;
        if (!shown) return undefined;
        const applied = `${layout.width}px`;
        center.style.marginLeft = applied;
        return () => {
          if (center.style.marginLeft === applied) center.style.marginLeft = previous;
        };
      }, [shown, layout.center, layout.width]);

      React.useLayoutEffect(() => {
        const header = layout.header;
        if (!header || !layout.canShow) return undefined;
        const previous = header.style.paddingRight;
        header.style.paddingRight = `${HEADER_TOGGLE_RESERVE}px`;
        return () => {
          if (header.style.paddingRight === `${HEADER_TOGGLE_RESERVE}px`) header.style.paddingRight = previous;
        };
      }, [layout.canShow, layout.header]);


      const tabButton = (mode, labelKey, count) => h('button', {
        type: 'button',
        className: 'dsct-tab',
        'data-dsct-tab': mode,
        'aria-pressed': prefs.mode === mode,
        title: t('tabs.hint'),
        onClick: () => { setMode(mode); },
      }, h('span', null, t(labelKey)), h('span', { className: 'dsct-count' }, loading ? '…' : String(count)));

      const renderTimelineRow = (row) => {
        const inToday = todayIds.has(row.id);
        return h(TimelineRow, {
          key: row.id,
          row,
          current: row.id === currentId,
          status: statusOf(row.summary, statuses, list),
          t,
          bounds,
          onOpen: (id) => { openSession(id); },
          getTriggerProps,
          inToday,
          todayPending: pendingToday,
          confirmRef: pendingToday && pendingToday.sessionId === row.id ? confirmTodayRef : undefined,
          onRequestToday: requestTodayChange,
          onConfirmToday: confirmTodayChange,
          onCancelToday: cancelTodayChange,
        });
      };

      let content;
      const showUnreadSection = prefs.mode === 'today' && unreadExtraRows.length > 0;
      if (loading) {
        content = h('div', { className: 'dsct-empty' },
          h('span', { className: 'dsct-empty-icon' }, h(TimelineGlyph, { size: 28 })),
          h('div', { className: 'dsct-empty-title' }, t('loading')));
      } else if (rows.length === 0 && !showUnreadSection) {
        content = h(EmptyTimeline, {
          mode: prefs.mode, t, onShowAll: showAllFromEmpty,
        });
      } else {
        content = h('div', { className: 'dsct-body', ref: bodyRef },
          rows.length > 0 ? h('ul', { className: 'dsct-list' }, rows.map(renderTimelineRow)) : null,
          showUnreadSection ? h(React.Fragment, null,
            h('div', {
              className: 'dsct-section-heading' + (rows.length === 0 ? ' dsct-section-heading--top' : ''),
              role: 'heading',
              'aria-level': 3,
              title: t('unread.hint'),
            },
            h('span', null, t('unread.title')),
            h('span', { className: 'dsct-section-count' }, String(unreadExtraRows.length))),
            h('ul', { className: 'dsct-list' }, unreadExtraRows.map(renderTimelineRow))) : null);
      }

      return h(React.Fragment, null,
        h('style', { 'data-dsh-plugin': NS }, CSS),
        h('span', {
          ref: markerRef, hidden: true, 'aria-hidden': 'true',
          'data-dsh-vice-timeline-anchor': '',
        }),
        layout.toggleVisible ? h('button', {
          ref: toggleRef,
          type: 'button',
          className: 'dsct-toggle',
          style: { left: layout.toggleLeft + 'px', top: layout.toggleTop + 'px' },
          title: t(shown ? 'toggle.hide' : 'toggle.show'),
          'aria-label': t(shown ? 'toggle.hide' : 'toggle.show'),
          'aria-expanded': shown,
          'aria-controls': 'dsh-vice-timeline-column',
          'data-dsh-vice-timeline-toggle': '',
          onClick: toggleCollapsed,
        }, h(CollapseGlyph, { collapsed: !shown, size: 16 })) : null,
        shown ? h('aside', {
          ref: asideRef,
          id: 'dsh-vice-timeline-column',
          className: 'dsct-root',
          'aria-label': t('title'),
          'data-dsh-vice-timeline': '',
          style: {
            left: layout.left + 'px',
            top: layout.top + 'px',
            width: layout.width + 'px',
            height: layout.height + 'px',
          },
        },
        h('div', { className: 'dsct-header' },
          h('button', {
            type: 'button',
            className: 'dsct-heading',
            'data-dsct-heading': '',
            title: t('heading.collapse'),
            'aria-label': t('heading.collapse'),
            'aria-expanded': true,
            'aria-controls': 'dsh-vice-timeline-column',
            onClick: collapseFromHeading,
          },
            h('span', { className: 'dsct-heading-icon' }, h(TimelineGlyph, { size: 18 })),
            h('span', { className: 'dsct-title' }, t('title'))),
          h('div', { className: 'dsct-tabs', role: 'group', 'aria-label': t('mode.aria') },
            tabButton('today', 'tab.today', todayViewCount),
            tabButton('all', 'tab.all', allRows.length))),
        content) : null);
    }

    class DockBoundary extends React.Component {
      constructor(props) {
        super(props);
        this.state = { error: null };
      }

      static getDerivedStateFromError(error) {
        return { error };
      }

      render() {
        if (this.state.error) return null;
        return h(ConversationTimelineDock, this.props);
      }
    }

    return {
      inject: ['slots', 'locale', 'uiWorkspace'],
      apply(ctx) {
        ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'dsh-vice-timeline: dictionaries');
        const uiWorkspace = ctx.uiWorkspace || ctx.get('uiWorkspace');
        const openSession = (sessionId) => { uiWorkspace.openSession(sessionId); };
        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'vice-timeline',
          order: 60,
          locale: NS,
          inject: () => ({ openSession }),
        }, DockBoundary));
      },
      __test: {
        readPrefs, writePrefs, basename, workspaceLabel, deriveRows, currentRowSessionId,
        dayBounds, formatRowTime, statusOf, sameLayout, localDayKey, normalizeIdList, selectTodayRows,
        isUnreadStatus, unreadRowsOutside,
      },
    };
  },
});
