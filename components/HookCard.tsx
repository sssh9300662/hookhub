import Link from 'next/link'
import type { Hook } from '@/lib/hooks'
import EventBadge from '@/components/EventBadge'
import RuntimeBadge from '@/components/RuntimeBadge'

export default function HookCard({ hook }: { hook: Hook }) {
  const { slug, name, description, events, runtime, author, repo } = hook

  return (
    <li className="relative">
      <article className="flex h-full flex-col gap-3 rounded-xl border border-foreground/10 bg-card p-5 transition hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-sm">
        <Link
          href={`/hooks/${slug}`}
          aria-label={`View ${name} hook`}
          className="absolute inset-0 rounded-xl"
        />
        <h2 className="text-lg font-semibold leading-snug">{name}</h2>
        <p className="line-clamp-2 text-sm text-foreground/70">{description}</p>
        <div className="mt-auto flex flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {events.map(event => (
              <EventBadge key={event} event={event} />
            ))}
            <RuntimeBadge runtime={runtime} />
          </div>
          <div className="relative z-10 flex items-center justify-between text-xs text-foreground/50">
            {author.url ? (
              <a
                href={author.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground/80"
              >
                {author.name}
              </a>
            ) : (
              <span>{author.name}</span>
            )}
            <a
              href={repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name} GitHub repository`}
              className="hover:text-foreground/80"
            >
              GitHub →
            </a>
          </div>
        </div>
      </article>
    </li>
  )
}