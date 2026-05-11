import hooksData from '@/data/hooks.json'

export type LifecycleEvent =
  | 'SessionStart' | 'UserPromptSubmit' | 'PreToolUse' | 'PostToolUse'
  | 'PostToolUseFailure' | 'Notification' | 'Stop' | 'SubagentStop'
  | 'PreCompact' | 'PostCompact' | 'SessionEnd' | 'FileChanged'
  | 'CwdChanged' | 'ConfigChange'

export type Runtime = 'bash' | 'python' | 'node' | 'deno' | 'other'

export type Hook = {
  slug: string
  name: string
  description: string
  events: LifecycleEvent[]
  matcher?: string
  runtime: Runtime
  author: { name: string; url?: string }
  repo: string
  settingsExample: string
  readme?: string
}

export function getAllHooks(): Hook[] {
  return hooksData as Hook[]
}

export function getHookBySlug(slug: string): Hook | undefined {
  return (hooksData as Hook[]).find(h => h.slug === slug)
}
