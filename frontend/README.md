# Store Phone El-Akkad Frontend

Arabic RTL Next.js storefront for the Store Phone El-Akkad phone store.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- shadcn/ui
- Lucide React

## Run

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

Open `http://localhost:3000`.

Set `NEXT_PUBLIC_API_URL=http://localhost:5000` unless the Flask API uses another URL.

## Main source folders

- `src/app/`: layout and routes
- `src/components/features/storefront.tsx`: storefront, cart, wishlist, and checkout UI
- `src/components/ui/`: shadcn components
- `src/data/catalog.ts`: approved catalog, accessory, repair, and recharge values
- `src/lib/api.ts`: typed Flask API calls
- `src/types/store.ts`: frontend data and API types

## Verification

```bash
npx tsc --noEmit
npm run typecheck
npm run build
npm run lint
```

## Production

Set `NEXT_PUBLIC_API_URL` to the public HTTPS URL of the Flask backend before building:

```bash
NEXT_PUBLIC_API_URL=https://api.example.com npm run build
```

Configure the backend `CORS_ORIGINS` value with the exact frontend production origin.

Do not read `node_modules/`, `.next/`, `out/`, `build/`, or coverage output while making source changes.
