import type { Runtime } from '@/lib/hooks'

const RUNTIME_STYLES: Record<Runtime, string> = {
  bash:   'bg-zinc-100 text-zinc-700',
  python: 'bg-sky-100 text-sky-700',
  node:   'bg-emerald-100 text-emerald-700',
  deno:   'bg-gray-900 text-gray-100',
  other:  'bg-gray-100 text-gray-600',
}

export default function RuntimeBadge({ runtime }: { runtime: Runtime }) {
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${RUNTIME_STYLES[runtime]}`}>
      {runtime}
    </span>
  )
}