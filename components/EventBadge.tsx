import type { LifecycleEvent } from '@/lib/hooks'

const EVENT_STYLES: Record<LifecycleEvent, string> = {
  SessionStart:        'bg-blue-100 text-blue-700',
  SessionEnd:          'bg-blue-100 text-blue-700',
  UserPromptSubmit:    'bg-violet-100 text-violet-700',
  PreToolUse:          'bg-orange-100 text-orange-700',
  PostToolUse:         'bg-green-100 text-green-700',
  PostToolUseFailure:  'bg-red-100 text-red-700',
  Notification:        'bg-yellow-100 text-yellow-700',
  Stop:                'bg-rose-100 text-rose-700',
  SubagentStop:        'bg-rose-100 text-rose-700',
  PreCompact:          'bg-purple-100 text-purple-700',
  PostCompact:         'bg-purple-100 text-purple-700',
  FileChanged:         'bg-slate-100 text-slate-600',
  CwdChanged:          'bg-slate-100 text-slate-600',
  ConfigChange:        'bg-slate-100 text-slate-600',
}

export default function EventBadge({ event }: { event: LifecycleEvent }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${EVENT_STYLES[event]}`}>
      {event}
    </span>
  )
}