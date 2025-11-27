## GreenChain Frontend

Next.js (App Router) + Tailwind UI for the GreenChain food-waste redistribution console. Includes reusable components (Navbar, Sidebar, Buttons, Inputs, Toast, StatusBadge), mock data, and hooks for auth and realtime sockets.

---

## Development Setup

```bash
# install deps
npm install

# run the dev server on http://localhost:3000
npm run dev

# lint
npm run lint
```

Node.js 18+ is recommended (matches Vercel’s runtime). Files auto-reload on save; main entry lives at `app/page.jsx`.

---

## Environment Variables

Create a `.env.local` (ignored by git) and supply the values that the API + verification flows expect:

| Variable | Description | Example |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | Base URL for REST calls (donation intake + verify endpoints). | `https://api.dev.greenchain.local` |
| `NEXT_PUBLIC_VERIFY_EXPLORER_URL` | Public blockchain explorer base that displays verification proofs. Used to render “View on blockchain” links. | `https://scan.dev.greenchain.local/events` |

`NODE_ENV` is set automatically by Next.js. Both values are surfaced in the UI (see donation create form + verify page) for clarity when bouncing between staging/prod.

### API URL & Blockchain Link
1. Copy `.env.local.example` (or see the table above) into `.env.local`.
2. Update `NEXT_PUBLIC_API_URL` to point at the environment-specific backend, e.g. staging or production gateway.
3. Update `NEXT_PUBLIC_VERIFY_EXPLORER_URL` to the explorer that exposes immutable verification receipts (could be a custom blockchain explorer or an L2 rollup UI).
4. Committers can mirror these values inside `vercel.json` (which references Vercel project secrets) so Preview/Prod deployments resolve the same URLs.

---

## Deployment Notes

- `vercel.json` is included to document which env vars must be configured inside Vercel (`@next_public_api_url`, `@next_public_verify_explorer_url`). Update it if new public vars are introduced.
- `next.config.mjs` lists allowed remote image hosts (currently Unsplash). Add to `images.remotePatterns` whenever you introduce a new CDN/domain or the Next.js build will fail.

---

## Useful Scripts & References

- `npm run dev` – start the local dev server.
- `npm run build` – create an optimized production build.
- `npm run lint` – run ESLint (Next.js rules + custom hooks/components).

Additional docs:

- [Next.js App Router Docs](https://nextjs.org/docs/app)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
