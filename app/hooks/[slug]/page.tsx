import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getAllHooks, getHookBySlug } from '@/lib/hooks'
import EventBadge from '@/components/EventBadge'
import RuntimeBadge from '@/components/RuntimeBadge'

export function generateStaticParams() {
  return getAllHooks().map(hook => ({ slug: hook.slug }))
}

export default async function HookDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const hook = getHookBySlug(slug)
  if (!hook) notFound()

  const { name, description, events, runtime, matcher, author, repo, settingsExample, readme } = hook

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      <Link href="/" className="mb-8 inline-block text-sm text-foreground/50 hover:text-foreground">
        ← All hooks
      </Link>

      <h1 className="mt-4 text-3xl font-bold tracking-tight">{name}</h1>
      <p className="mt-3 text-foreground/70">{description}</p>

      <div className="mt-6 flex flex-wrap gap-2">
        {events.map(event => (
          <EventBadge key={event} event={event} />
        ))}
        <RuntimeBadge runtime={runtime} />
      </div>

      {matcher && (
        <div className="mt-4 text-sm">
          <span className="font-medium">Matcher: </span>
          <code className="rounded bg-foreground/8 px-1.5 py-0.5 font-mono text-xs">{matcher}</code>
        </div>
      )}

      <div className="mt-8">
        <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/50">Settings example</h2>
        <pre className="overflow-x-auto rounded-xl border border-foreground/10 bg-foreground/5 p-4 font-mono text-sm leading-relaxed">
          {settingsExample}
        </pre>
      </div>

      {readme && (
        <div className="mt-8">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-foreground/50">README</h2>
          <pre className="whitespace-pre-wrap text-sm text-foreground/70">{readme}</pre>
        </div>
      )}

      <div className="mt-10 flex items-center gap-6 border-t border-foreground/10 pt-6 text-sm text-foreground/50">
        {author.url ? (
          <a href={author.url} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
            {author.name}
          </a>
        ) : (
          <span>{author.name}</span>
        )}
        <a href={repo} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">
          View on GitHub →
        </a>
      </div>
    </main>
  )
}