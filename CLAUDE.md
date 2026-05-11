@AGENTS.md

# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Stack

- **Next.js 16.2.6** (App Router) + **React 19** + **TypeScript 5** (strict)
- **Tailwind CSS 4** (PostCSS, `@import "tailwindcss"` syntax — not `@tailwind` directives)
- Turbopack is the default bundler for both `next dev` and `next build`
- Node.js 20.9+ required

## Commands

```bash
npm run dev      # start dev server (Turbopack)
npm run build    # production build (Turbopack)
npm run start    # start production server
npm run lint     # run ESLint
```

## Next.js 16 Breaking Changes (vs your training data)

**Before writing any code**, read the relevant guide in `node_modules/next/dist/docs/`.

Key differences from older versions:

- **Async-only Request APIs**: `cookies()`, `headers()`, `draftMode()`, and `params`/`searchParams` props in layouts/pages/routes are now **fully async**. Always `await` them — synchronous access is removed.
  ```ts
  // ✓ correct
  const cookieStore = await cookies()
  const { slug } = await params
  ```

- **`middleware` → `proxy`**: The `middleware.ts` filename and export are deprecated. Use `proxy.ts` with `export function proxy(request: Request)`. The `edge` runtime is **not** supported in `proxy` (nodejs only). Keep using `middleware.ts` if you need edge runtime.

- **`revalidateTag` requires second arg**: Must pass a `cacheLife` profile as the second argument.

- **`cacheLife` / `cacheTag` are stable**: Drop any `unstable_` prefix.

- **`next lint` deprecated**: Use `eslint` CLI directly (`npm run lint`).

- **Config renames**: `skipMiddlewareUrlNormalize` → `skipProxyUrlNormalize`.

## Tailwind CSS 4 Differences

- Import with `@import "tailwindcss"` in CSS (not `@tailwind base/components/utilities`)
- Theme tokens defined in CSS with `@theme inline { ... }`, not `tailwind.config.js`
- Custom CSS variables registered under `@theme` are available as Tailwind utilities automatically

## App Router Structure

```
app/
  layout.tsx      # root layout (Geist fonts, html/body)
  page.tsx        # home route (/)
  globals.css     # Tailwind import + CSS theme tokens
public/           # static assets (served at /)
```

Pages and layouts can use Server Components by default; add `"use client"` only when you need browser APIs or interactivity.
