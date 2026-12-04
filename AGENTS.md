<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
# DevJournal Project Instructions

## Project Overview
Full-stack developer blogging platform.

## Technology Stack
- Next.js
- React
- TypeScript
- Tailwind CSS
- Supabase
- PostgreSQL

## Development Standards
- Use TypeScript.
- Prefer Server Components.
- Use Client Components only when necessary.
- Write reusable components.
- Follow existing project conventions.
- Avoid unnecessary dependencies.

## Security
- Never expose secret keys.
- Validate inputs on the server.
- Protect admin routes.
- Implement database Row Level Security.

## Testing
- Write meaningful tests.
- Never claim tests pass without executing them.

## AI Development Rules
- Inspect existing files before modifying them.
- Read relevant Next.js documentation.
- Explain important technical decisions.
- Avoid unnecessary complexity.
- Never pretend unfinished functionality is complete.