import { getAllHooks } from '@/lib/hooks'
import HookCard from '@/components/HookCard'

export default function HookGrid() {
  const hooks = getAllHooks()

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {hooks.map(hook => (
        <HookCard key={hook.slug} hook={hook} />
      ))}
    </ul>
  )
}
