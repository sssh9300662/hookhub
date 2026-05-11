import HookGrid from '@/components/HookGrid'

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">HookHub</h1>
        <p className="mt-2 text-foreground/60">
          A community directory of open-source Claude Code hooks — lifecycle scripts that extend and automate your AI coding sessions.
        </p>
      </header>
      <HookGrid />
    </main>
  )
}
