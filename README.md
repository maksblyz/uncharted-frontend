# Uncharted Frontend

Next.js chart editor — upload a CSV, pick a chart type, customize with the inspector or AI prompts.

## Prerequisites

- Node.js 20+
- pnpm
- [uncharted-api](https://github.com/maksblyz/uncharted-api) running separately (required for AI styling)

## Setup

```bash
pnpm install
cp .env.example .env.local   # optional — defaults to http://127.0.0.1:8000
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

| Variable | Default | Description |
|----------|---------|-------------|
| `BACKEND_URL` | `http://127.0.0.1:8000` | uncharted-api base URL (used by the `/api/design` proxy) |

For production (e.g. Vercel), set `BACKEND_URL` to your deployed API URL.

## API contract

The frontend proxies `POST /api/design` to the backend. Request body:

```json
{
  "prompt": "dark mode",
  "chart_type": "bar",
  "data_profile": { "rowCount": 50, "columns": [] },
  "current_spec": {},
  "message_history": []
}
```

Response: SSE stream of `data: {ChartSpec patch}` lines, ending with `data: [DONE]`.

Chart spec types are defined in `src/types/index.ts` and must stay in sync with the API's Pydantic models.

## Scripts

- `pnpm dev` — development server
- `pnpm build` — production build
- `pnpm start` — run production build
- `pnpm lint` — ESLint
