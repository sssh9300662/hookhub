import type { LifecycleEvent } from '@/lib/hooks'

const EVENT_STYLES: Record<LifecycleEvent, string> = {
  SessionStart:        'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  SessionEnd:          'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300',
  UserPromptSubmit:    'bg-violet-100 text-violet-700 dark:bg-violet-900/40 dark:text-violet-300',
  PreToolUse:          'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
  PostToolUse:         'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300',
  PostToolUseFailure:  'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300',
  Notification:        'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/40 dark:text-yellow-300',
  Stop:                'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  SubagentStop:        'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
  PreCompact:          'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  PostCompact:         'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-300',
  FileChanged:         'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  CwdChanged:          'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
  ConfigChange:        'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400',
}

export default function EventBadge({ event }: { event: LifecycleEvent }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${EVENT_STYLES[event]}`}>
      {event}
    </span>
  )
}