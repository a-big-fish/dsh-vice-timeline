/**
 * Host half of the Vice Timeline bundle.
 *
 * The plugin is browser-only: it reads the Client's already-published session
 * and workspace snapshots through slot props and never changes session logs.
 * This empty entry exists so the bundle has a Host row and its `dsh.client`
 * manifest is discovered.
 */
export function apply() {}
