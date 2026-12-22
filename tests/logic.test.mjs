import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const source = readFileSync(new URL('../client.js', import.meta.url), 'utf8')
let definition
const sandbox = {
  window: {
    __ModuleLoader__: {
      load(input) { definition = input },
    },
  },
}
vm.runInNewContext(source, sandbox, { filename: 'client.js' })
assert.equal(definition.id, 'dsh-vice-timeline')
const plugin = definition.factory(() => ({ createElement() { return null }, Component: class {} }))
const logic = plugin.__test

const summary = (id, updatedAt, extra = {}) => ({
  id, displayTitle: id, updatedAt, running: false, blank: false,
  retainedBy: {}, ...extra,
})
const now = new Date(2026, 11, 21, 14, 30).getTime()
const day = (h, m = 0, offset = 0) => new Date(2026, 11, 21 + offset, h, m).getTime()

const list = {
  ids: ['today-early', 'today-late', 'yesterday', 'old', 'archived', 'blank', 'sub', 'side', 'zero'],
  byId: {
    'today-early': summary('today-early', day(9), { title: 'Early', retainedBy: { mainView: 1 } }),
    'today-late': summary('today-late', day(13, 5), { title: 'Late', cwd: 'D:\\work\\late-project' }),
    'yesterday': summary('yesterday', day(10, 0, -1), { title: 'Yesterday', cwd: '/work/yesterday-project' }),
    'old': summary('old', new Date(2025, 5, 1, 8).getTime(), { title: 'Old' }),
    'archived': summary('archived', day(14), { title: 'Archived' }),
    'blank': summary('blank', day(14), { blank: true }),
    'sub': summary('sub', day(14), { title: 'Subagent', origin: 'subagent', parentId: 'today-early' }),
    'side': summary('side', day(14), { title: 'Side', origin: 'side', parentId: 'today-early' }),
    'zero': summary('zero', 0, { title: 'Fallback row' }),
  },
  projectionsBySession: {},
}
const workspaces = [
  { workspaceId: 'w1', path: 'D:\\work\\alpha', title: 'alpha', sessionIds: ['today-late'] },
  { workspaceId: 'w2', path: 'D:\\work\\beta', title: 'D:\\work\\beta', sessionIds: ['today-early'] },
]

const rows = logic.deriveRows(list, workspaces, ['archived'])
assert.equal(JSON.stringify(rows.map((row) => row.id)), JSON.stringify(['today-late', 'today-early', 'yesterday', 'old']))
assert.equal(rows.find((row) => row.id === 'today-late').workspace, 'alpha')
assert.equal(rows.find((row) => row.id === 'today-early').workspace, 'beta')
assert.equal(rows.find((row) => row.id === 'yesterday').workspace, 'yesterday-project')
assert.equal(rows.find((row) => row.id === 'today-early').storedTitle, 'Early')

const bounds = logic.dayBounds(now)
const todayRows = rows.filter((row) => row.updatedAt >= bounds.todayStart && row.updatedAt < bounds.tomorrowStart)
assert.equal(JSON.stringify(todayRows.map((row) => row.id)), JSON.stringify(['today-late', 'today-early']))
assert.equal(todayRows[0].updatedAt > todayRows[1].updatedAt, true)
assert.equal(todayRows.every((row) => new Date(row.updatedAt).toDateString() === new Date(now).toDateString()), true)

const todayKey = logic.localDayKey(now)
assert.equal(todayKey, '2026-12-21')
const overriddenToday = logic.selectTodayRows(
  rows, bounds, { todayKey, todayAdds: ['old'], todayRemovals: ['today-early'] }, todayKey,
)
assert.equal(JSON.stringify(overriddenToday.map((row) => row.id)), JSON.stringify(['today-late', 'old']))
const staleOverrides = logic.selectTodayRows(
  rows, bounds, { todayKey: '2026-12-20', todayAdds: ['old'], todayRemovals: ['today-early'] }, todayKey,
)
assert.equal(JSON.stringify(staleOverrides.map((row) => row.id)), JSON.stringify(['today-late', 'today-early']))
const addWinsOverlap = logic.selectTodayRows(
  rows, bounds, { todayKey, todayAdds: ['old'], todayRemovals: ['old'] }, todayKey,
)
assert.equal(JSON.stringify(addWinsOverlap.map((row) => row.id)), JSON.stringify(['today-late', 'today-early', 'old']))

assert.equal(logic.currentRowSessionId(list), 'today-early')
const subActive = structuredClone(list)
subActive.byId['today-early'].retainedBy = {}
subActive.byId.sub.retainedBy = { mainView: 1 }
assert.equal(logic.currentRowSessionId(subActive), 'today-early')

const statuses = new Map([
  ['a', { pendingInteraction: { kind: 'approval' }, running: true }],
  ['b', { running: true, completionUnread: true }],
  ['c', { running: false, completionFailed: true }],
  ['d', { running: false, completionUnread: true }],
])
assert.equal(JSON.stringify(logic.statusOf(summary('a', 1), statuses)), JSON.stringify({ tone: 'warn', key: 'status.waitingApproval' }))
assert.equal(JSON.stringify(logic.statusOf(summary('b', 1), statuses)), JSON.stringify({ tone: 'running', key: 'status.running' }))
assert.equal(JSON.stringify(logic.statusOf(summary('c', 1), statuses)), JSON.stringify({ tone: 'error', key: 'status.failed' }))
assert.equal(JSON.stringify(logic.statusOf(summary('d', 1), statuses)), JSON.stringify({ tone: 'success', key: 'status.unread' }))
assert.equal(logic.statusOf(summary('e', 1), statuses), undefined)

const parent = summary('parent', 1)
const child = summary('child', 1, { origin: 'subagent', parentId: 'parent', running: true })
const parentList = {
  byId: { parent, child },
  projectionsBySession: { parent: { values: { subagentCatalog: [{ id: 'child' }] } } },
}
assert.equal(JSON.stringify(logic.statusOf(parent, new Map(), parentList)), JSON.stringify({ tone: 'running', key: 'status.running' }))
assert.equal(JSON.stringify(logic.statusOf(parent, new Map([['child', { running: true }]]), parentList)), JSON.stringify({ tone: 'running', key: 'status.running' }))
assert.equal(logic.statusOf(parent, new Map([['child', { running: false }]]), parentList), undefined)
assert.equal(JSON.stringify(logic.statusOf(parent, new Map([['parent', { pendingInteraction: { kind: 'question' }, running: true }]]), parentList)), JSON.stringify({ tone: 'warn', key: 'status.waitingAnswer' }))

const unreadStatuses = new Map([
  ['today-late', { completionUnread: true }],
  ['today-early', { completionUnread: true }],
  ['yesterday', { completionUnread: true }],
  ['old', { completionFailed: true }],
])
const mainTodayIds = new Set(['today-late', 'today-early'])
assert.equal(JSON.stringify(logic.unreadRowsOutside(rows, mainTodayIds, unreadStatuses).map((row) => row.id)), JSON.stringify(['yesterday', 'old']))
assert.equal(JSON.stringify(logic.unreadRowsOutside(rows, new Set(['today-late', 'today-early', 'yesterday', 'old']), unreadStatuses)), '[]')
assert.equal(JSON.stringify(logic.unreadRowsOutside(rows, new Set(), new Map([['yesterday', { completionUnread: false }]]))), '[]')
assert.equal(logic.isUnreadStatus({ completionUnread: true }), true)
assert.equal(logic.isUnreadStatus({ completionFailed: true }), true)
assert.equal(logic.isUnreadStatus({ running: true }), false)

const translate = (key) => ({ 'time.yesterday': '昨天' }[key] || key)
assert.equal(logic.formatRowTime(day(9, 7), bounds, translate), '09:07')
assert.equal(logic.formatRowTime(day(23, 5, -1), bounds, translate), '昨天 23:05')
assert.equal(logic.formatRowTime(new Date(2026, 2, 4, 8).getTime(), bounds, translate), '3/4')
assert.equal(logic.formatRowTime(new Date(2025, 2, 4, 8).getTime(), bounds, translate), '2025/3/4')

assert.equal(logic.basename('E:\\novels\\book\\'), 'book')
assert.equal(logic.basename('/home/me/project'), 'project')
assert.equal(logic.workspaceLabel({ path: 'D:\\work\\beta', title: 'D:\\work\\beta' }), 'beta')

// Exercise the real localStorage helpers with a minimal store.
const values = new Map()
sandbox.window.localStorage = {
  getItem(key) { return values.has(key) ? values.get(key) : null },
  setItem(key, value) { values.set(key, value) },
}
logic.writePrefs({
  mode: 'all', collapsed: true, todayKey, todayAdds: ['old', 'old', 42], todayRemovals: ['today-early'],
})
assert.equal(JSON.stringify(logic.readPrefs(now)), JSON.stringify({
  mode: 'all', collapsed: true, todayKey, todayAdds: ['old'], todayRemovals: ['today-early'],
}))
assert.equal(JSON.stringify(logic.readPrefs(day(15, 0, 1))), JSON.stringify({
  mode: 'all', collapsed: true, todayKey: '2026-12-22', todayAdds: [], todayRemovals: [],
}))
sandbox.window.localStorage.setItem('dsh.vice-timeline.preferences.v1', '{bad json')
assert.equal(JSON.stringify(logic.readPrefs(now)), JSON.stringify({
  mode: 'today', collapsed: false, todayKey, todayAdds: [], todayRemovals: [],
}))

console.log('logic tests passed: 40 assertions')
