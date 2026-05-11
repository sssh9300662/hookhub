/# HookHub MVP Spec

## Context

`hookhub` 目前是一份空的 Next.js 16 + Tailwind 4 + React 19 scaffold（`app/page.tsx` 仍是 Create-Next-App 預設模板）。目標是把它改造成 **HookHub** — 一個瀏覽社群開源 Claude Code hooks 的目錄站。

MVP 嚴格限定為「以 grid 展示 hook 卡片」，外加站內 detail page。資料來源為本地 JSON seed 檔（後續可換來源）。**無搜尋、無篩選、無使用者互動**。

## Domain model: Claude Code hook

依據官方文件（https://code.claude.com/docs/en/hooks-guide），一個 hook 是 settings.json 中一條 `{ event, matcher, type, command }` 設定。社群開源 hook 的關鍵 metadata：

- **lifecycle event** — 觸發時機（如 `PreToolUse`、`PostToolUse`、`SessionStart`、`UserPromptSubmit`、`Notification`、`Stop`、`SessionEnd`、`PreCompact` 等近 30 種）
- **matcher** — tool name pattern（如 `Edit|Write`、`Bash`、`mcp__.*`）
- **runtime** — 執行時的 shell / 語言（bash, python, node, jq, …）
- **scope** — `user`（`~/.claude/settings.json`）或 `project`（`.claude/settings.json`）

## TypeScript data shape

定義在 `lib/hooks.ts`：

```ts
export type LifecycleEvent =
  | 'SessionStart' | 'UserPromptSubmit' | 'PreToolUse' | 'PostToolUse'
  | 'PostToolUseFailure' | 'Notification' | 'Stop' | 'SubagentStop'
  | 'PreCompact' | 'PostCompact' | 'SessionEnd' | 'FileChanged'
  | 'CwdChanged' | 'ConfigChange'

export type Runtime = 'bash' | 'python' | 'node' | 'deno' | 'other'

export type Hook = {
  slug: string                 // url-safe id, also filename for detail route
  name: string                 // 顯示名稱
  description: string          // 一句話說明（卡片 + detail）
  events: LifecycleEvent[]     // 至少 1 個
  matcher?: string             // 例：'Edit|Write'
  runtime: Runtime
  author: { name: string; url?: string }
  repo: string                 // GitHub URL
  settingsExample: string      // settings.json 片段（detail page 顯示）
  readme?: string              // 選填 markdown 描述（detail page）
}
```

## Seed data

`data/hooks.json` 內含 8–10 筆真實或擬真範例，涵蓋多種 event / runtime 以視覺化 grid。靈感來源：
- `hesreallyhim/awesome-claude-code`
- `disler/claude-code-hooks-mastery`

每筆需湊齊上面所有必填欄位，slug 全小寫 kebab-case。

## File layout to add

```
app/
  page.tsx                # ← 改寫：HookHub 首頁，render <HookGrid />
  layout.tsx              # ← 改寫：metadata title / description、header
  hooks/
    [slug]/
      page.tsx            # detail page，async params
  globals.css             # ← 視需要新增 theme tokens（卡片背景色等）
components/
  HookGrid.tsx            # 純 server component，map data → <HookCard />
  HookCard.tsx            # 卡片本體（連到 /hooks/[slug]）
  EventBadge.tsx          # lifecycle event 彩色 chip
  RuntimeBadge.tsx        # runtime 圖示 chip
lib/
  hooks.ts                # type 宣告 + getAllHooks() / getHookBySlug()
data/
  hooks.json              # seed
```

注意：
- 全部 server components，**不加 `"use client"`**
- detail page 用 Next.js 16 async params：`const { slug } = await params`
- 不需要 `generateStaticParams`（MVP 不強求 SSG，但 nice-to-have，可實作）
- 不寫 `proxy.ts` / `middleware.ts`

## 卡片設計（HookCard）

每張卡片包含（由上到下）：

1. **Header**：hook 名稱（`text-lg font-semibold`）
2. **Description**：一句描述，`line-clamp-2 text-sm text-foreground/70`
3. **Badges row**：lifecycle event chips（多個可堆疊）+ runtime chip
4. **Footer**：作者名稱（連 GitHub）+ repo 圖示連結

整張卡片用 `<Link href={`/hooks/${slug}`}>` 包起來，hover 時 `border-foreground/30` + 微微浮起（`transition`）。

無障礙：`<Link>` 帶 `aria-label={`View ${name} hook`}`，外層卡片 `tabindex` 由 `<a>` 預設提供，無需額外處理。

## Grid 排版

`<HookGrid>` 用 Tailwind grid：

```tsx
<ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
```

容器外層 `<main className="mx-auto max-w-6xl px-6 py-12">`，加一個簡短 `<header>` 介紹 HookHub 是什麼。

## Detail page（/hooks/[slug]）

- 從 `getHookBySlug(slug)` 取資料；查無回傳 → `notFound()`
- 顯示：完整描述、events badges、runtime、matcher、`settingsExample` 用 `<pre>` 區塊呈現、原 repo 連結
- MVP 不 render markdown；`readme` 直接 `<pre className="whitespace-pre-wrap">` 顯示即可
- 麵包屑：`← All hooks`

## Styling 規範（依 frontend/CLAUDE.md）

- Tailwind classes only，不寫 `<style>` / 自訂 CSS（`globals.css` 內 theme tokens 例外）
- early return、`const handleX = () => …`、不加分號
- 事件 handler 用 `handle*` 前綴（MVP 幾乎用不到，因純展示）
- accessibility：可點元素 `aria-label`、語意化 `<ul>/<li>`/`<article>`

## CLAUDE.md 待補（落地時加）

新增一段「HookHub data layer」說明 seed 檔位置、Hook type、新增 hook 的步驟（編輯 `data/hooks.json` → 補齊欄位）。

## Critical files to be modified or created

| Path | Action |
|------|--------|
| `app/page.tsx` | rewrite |
| `app/layout.tsx` | rewrite metadata |
| `app/hooks/[slug]/page.tsx` | create |
| `components/HookGrid.tsx` | create |
| `components/HookCard.tsx` | create |
| `components/EventBadge.tsx` | create |
| `components/RuntimeBadge.tsx` | create |
| `lib/hooks.ts` | create |
| `data/hooks.json` | create |
| `app/globals.css` | minor token additions（選用） |

## Reuse notes

- **Geist fonts** 已在 `app/layout.tsx` 配好，繼續沿用
- **Tailwind 4 theme tokens**（`--background` / `--foreground`）已存在 `globals.css`，新增 token（如 `--card`、`--border`）放同一個 `@theme inline` 區塊
- 不引入新依賴；MVP 用 Next.js 內建 `<Link>` + Tailwind 即可

## Verification

1. `npm run dev` → 開 `http://localhost:3000`，確認 grid 顯示所有 seed hooks，RWD 在 sm/lg/xl 斷點正常
2. 點任一卡片 → 進入 `/hooks/<slug>`，所有欄位顯示、`settingsExample` 程式碼區塊可讀
3. 故意輸入不存在 slug（如 `/hooks/nope`）→ 顯示 Next.js 預設 404
4. `npm run build` → 確認 type-check 與 build 通過（Next.js 16 Turbopack）
5. `npm run lint` → 0 errors
6. 用 Chrome DevTools MCP 開首頁截圖，目視確認 grid 視覺
