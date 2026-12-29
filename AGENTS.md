# Store Phone El-Akkad - Project and Migration Guide

## Repository status

This repository is a migration from a working Arabic RTL phone-store prototype.

- `old-files/` is the legacy/reference area. It is read-only until migration is explicitly complete.
- Do not move, rename, delete, or overwrite legacy files unless the user approves that change.
- The active application is not implemented yet. Create `frontend/` and `backend/` for the migrated app.
- `old-files/store.db` contains the existing SQLite data and must be preserved or copied; do not modify or replace it silently.
- `old-files/ol.pkt` is a binary Packet Tracer project. It is not part of the web application.
- `old-files/python create_project.py.json` is an unrelated setup artifact containing FastAPI example content. It must not be treated as the current backend implementation.

## Legacy inventory

### Frontend

- `old-files/index.html`: Primary Arabic RTL storefront. It contains the complete HTML structure and an embedded JavaScript application.
- `old-files/script.js`: An older standalone JavaScript catalog variant. It is not loaded by the primary HTML and should be used only as a feature/reference cross-check.
- `old-files/style.css`: An older standalone stylesheet variant. It is not loaded by the primary HTML and should be used only as a visual/reference cross-check.

The primary legacy page includes:

- Sticky Arabic RTL header, brand navigation, search, sorting, and mobile bottom navigation.
- Phone catalog grouped by Samsung, Apple, Xiaomi, Oppo, Realme, Honor, Vivo, and Infinix.
- Product detail dialogs with specifications and images.
- Price and brand filtering, text search, and ascending/descending sorting.
- Wishlist persistence through `localStorage`.
- Shopping cart persistence through `localStorage`.
- Quantity changes, removal, totals, and checkout in a cart dialog.
- Accessories catalog.
- Repair services catalog.
- Recharge form and preset recharge cards for Vodafone, Orange, e&, and WE.
- Checkout fields for name, phone, address, and payment method.
- WhatsApp order handoff.
- Payment-method information and payment-mode UI.
- Empty, toast, and dialog states.

### Backend

The real existing backend is Flask in `old-files/app.py`. It uses SQLite and also writes a legacy `orders.json` file.

Existing framework and persistence:

- Flask
- `flask-cors`
- SQLite database: `store.db`
- Legacy JSON file: `orders.json`
- Server: `127.0.0.1:5000`
- Debug development mode

Existing endpoints:

| Method | Path          | Purpose                                                                    |
| ------ | ------------- | -------------------------------------------------------------------------- |
| `POST` | `/api/orders` | Creates an order, appends it to `orders.json`, and inserts it into SQLite. |
| `GET`  | `/api/orders` | Returns all SQLite orders, newest first.                                   |
| `GET`  | `/api/sales`  | Returns totals and product-level sales aggregates.                         |

The POST payload shape is:

```json
{
  "productName": "string",
  "price": "number|string",
  "selectedOption": "string"
}
```

Preserve the existing success and error behavior unless the client approves a response-shape change. Invalid/missing prices currently become `0` in SQLite. Missing JSON currently returns `{"success": false, "message": "لم يتم إرسال بيانات"}` with HTTP 400.

## Target stack

```text
/
├── AGENTS.md
├── old-files/               # Read-only legacy reference
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   │   ├── ui/
│   │   │   └── features/
│   │   ├── lib/
│   │   │   ├── api.ts
│   │   │   └── utils.ts
│   │   └── types/
│   └── .env.local.example
└── backend/
    ├── app.py
    ├── requirements.txt
    ├── .env.example
    └── store.db
```

- Frontend: Next.js App Router, strict TypeScript, Tailwind CSS, shadcn/ui, and `lucide-react`.
- Backend: keep Flask. Do not replace it with FastAPI or Django.
- API communication: typed REST calls in `frontend/src/lib/api.ts` using `NEXT_PUBLIC_API_URL`.
- Preserve the existing Flask endpoint URLs, payload fields, and response fields.

## Initial inspection workflow

When starting a migration task, first inspect the project and inventory the implementation. Do not edit code until the inventory is complete and the requested feature or migration scope is clear.

For a full migration, inspect:

1. Legacy HTML, CSS, and JavaScript.
2. Flask routes and SQLite schema.
3. `store.db`.
4. Existing environment and dependency files.
5. Image and asset references.

Return or record: existing pages/features, endpoints, migration map, and unclear requirements before building.

## Frontend rules

- Use `src/app/` exclusively. Do not create a `pages/` directory.
- Default to Server Components. Use `"use client"` only for state, forms, event handlers, dialogs, or browser APIs.
- Use strict TypeScript. Define API payloads and responses in `src/types/`.
- Never use `any`. Use explicit interfaces or unknown with narrowing.
- Keep backend calls in `src/lib/api.ts`; do not duplicate backend business logic in Next.js.
- Do not expose secrets in `NEXT_PUBLIC_*` variables.
- Use Tailwind utilities and shadcn/ui components instead of copying legacy CSS.
- Preserve the existing navy/gold brand direction, Arabic RTL layout, product copy, and user flows.
- Provide loading, empty, error, and success states for every API-backed view.
- Use accessible labels, focus states, dialog behavior, keyboard navigation, and reduced-motion support.
- Use mobile-first responsive layouts.
- Add the Cairo font through the Next.js-supported font setup if available; do not rely on an external CSS import.
- Preserve browser-side wishlist and cart persistence unless auth/state requirements change it.

## Backend rules

- Keep Flask, SQLite, the existing endpoint URLs, payload names, and response shapes.
- Keep `old-files/app.py` intact as reference. Copy or migrate it carefully into `backend/` rather than editing the legacy file.
- Refactor into app modules only if the migration requires it; document any route or schema change first.
- Configure CORS for `http://localhost:3000` and any explicitly approved production origin.
- Use environment variables for host, port, database path, and secrets.
- Add `backend/.env.example`; never commit real credentials or secrets.
- Resolve database and JSON paths relative to `backend/` or an environment variable, not the shell working directory.
- Preserve both JSON and SQLite order writes unless the client approves removing the duplicate JSON behavior.
- Do not silently drop SQLite rows or reorder/change reporting calculations.
- Keep parameterized SQLite queries.
- Run with `python app.py` or a documented Flask command on port 5000 unless the client approves a port change.

## Migration mapping

Use these baseline route and component mappings:

| Legacy section                      | Next.js App Router target                             |
| ----------------------------------- | ----------------------------------------------------- |
| Storefront main page                | `src/app/page.tsx`                                    |
| Phone catalog                       | `src/components/features/catalog/`                    |
| Product detail dialog               | `src/components/features/products/product-dialog.tsx` |
| Search and sorting                  | `src/components/features/catalog/catalog-toolbar.tsx` |
| Wishlist                            | `src/components/features/wishlist/`                   |
| Cart                                | `src/components/features/cart/`                       |
| Checkout                            | `src/components/features/cart/checkout-form.tsx`      |
| Accessories                         | `src/components/features/accessories/`                |
| Repair services                     | `src/components/features/repair/`                     |
| Recharge cards and form             | `src/components/features/recharge/`                   |
| Shared header and bottom navigation | `src/components/features/store-shell/`                |

Routes should be added only when they improve real navigation or deep links. The prototype can initially remain a single `/` storefront with dialogs and anchor navigation.

API-facing types should cover at least:

- Create order request.
- Create order response.
- SQLite order response.
- Sales report response.
- Product-level sales aggregate.

The catalog, repair, accessory, and recharge values are currently hard-coded in legacy frontend JavaScript. Move them to typed frontend data or approved backend endpoints, but do not invent API endpoints or silently change prices/specifications.

## Data and behavior assumptions

- The primary storefront is `old-files/index.html`; embedded JS in that file is more complete than `old-files/script.js`.
- Prices in legacy catalog data may be placeholders or future values; do not change them without the client.
- `price: 0` in the legacy catalog means "ask for price", not zero EGP.
- The WhatsApp number is a configuration value, not a backend secret.
- The Visa card link is currently empty and may require a real payment provider decision.
- Recharge is currently a frontend cart item flow; no backend recharge endpoint exists.
- A checkout currently submits/order-hands off via WhatsApp and legacy `POST /api/orders` behavior must be verified.
- Wishlist and cart use browser local storage. A migration must preserve their persisted keys or define an explicit migration.

## Guardrails

- Never install heavy dependencies without stating the purpose.
- Prefer package-manager, scaffold, and migration tools over manual generated boilerplate.
- Make small, complete changes and keep legacy files untouched.
- Do not rewrite working code where a targeted update works.
- Do not change a route, payload, response shape, database table, or behavior without listing the change and receiving approval.
- Do not add authentication, accounts, online payment processing, or new product management screens unless requested.
- Do not add a new API endpoint if the feature can preserve the existing endpoint behavior.
- No fabricated prices, specifications, phone numbers, payment providers, or API responses.

## Verification

After each migrated feature or route:

1. Run `npx tsc --noEmit` or `npm run build` from `frontend/`.
2. Verify Python syntax with `python -m compileall app.py` or the repository-specific Flask command.
3. Start Flask and confirm the API is reachable.
4. Start Next.js and test the affected RTL/mobile flow end to end.
5. Verify browser persistence, dialogs, form validation, and API error/loading/empty states.
6. Summarize changed files, remaining legacy dependencies, and unresolved client decisions.

## Completed migration status

The primary migration is implemented:

- `frontend/` contains a Next.js 16 App Router, strict-TypeScript storefront with Tailwind CSS, shadcn/ui, and `lucide-react`.
- `backend/` contains the migrated Flask API and a copy of the existing SQLite database.
- The storefront is an Arabic RTL single-page experience with sticky navigation, catalog search, price sorting, brand sections, product dialogs, wishlist persistence, cart persistence, quantity controls, recharge, repair, accessories, checkout, and WhatsApp handoff.
- Checkout calls `POST /api/orders` and then opens WhatsApp with the complete order summary.
- `old-files/` remains untouched and available for reference.

### Implemented paths

| Path | Purpose |
| --- | --- |
| `/` | Refined store homepage |
| `/api/orders` | Flask order creation and retrieval |
| `/api/sales` | Existing SQLite sales report |

### Remaining client decisions

- Confirm final prices and specifications for every catalog model.
- Confirm that the copied database should become the production database or be replaced by a separate migration.
- Confirm whether recharge should remain a frontend cart item or become a real backend provider integration.
- Supply a real Visa payment gateway URL before enabling card payments.
- Supply final WhatsApp, payment, branding, and image assets if they differ from legacy values.
- Replace placeholder Pexels device photography or add approved local product images.

### Final verification

Verified successfully:

- `npx tsc --noEmit`
- `npm run build`
- `npm run lint`
- Python syntax compilation
- Flask response from `http://127.0.0.1:5000/api/sales`
- Next.js HTTP 200 response from `http://localhost:3000`
- Flask missing-JSON order response with HTTP 400
- Flask debug mode disabled by default in deployment configuration

Resolved implementation fixes:

- Checkout payment selection is controlled TypeScript state instead of relying on native `FormData`.
- Recharge cart items and their product records persist across reloads.
- Repeated recharge selections merge into the existing cart quantity.
- Flask database and JSON paths resolve relative to `backend/` or an approved absolute environment path.
- Gunicorn deployment guidance and production environment configuration are documented.

## Project completion levels

Work in order. Do not jump to a later level unless the current level is complete and verified.

| Level | Scope | Status | Exit criteria |
| --- | --- | --- | --- |
| 1 | Repository structure and legacy inventory | Complete | Frontend, backend, legacy, and migration structure are documented. |
| 2 | Next.js RTL shell and design system | Complete | Arabic layout, Cairo font, sticky header, navigation, Tailwind, and shadcn UI are integrated. |
| 3 | Catalog and store sections | Complete | Phones, brands, accessories, repair, recharge, search, sorting, dialogs, and empty states work. |
| 4 | Browser state and checkout | Complete | Cart, wishlist, quantities, totals, checkout validation, and WhatsApp handoff work with local persistence. |
| 5 | Flask API integration | Complete | Existing order and sales endpoints are preserved and the Next.js checkout submits typed orders. |
| 6 | Real content and asset review | Pending | Final prices, specifications, WhatsApp number, payment details, and approved device images are provided. |
| 7 | Quality and end-to-end verification | In progress | Production build, lint, API behavior, and live HTTP checks pass; visual browser and checkout automation remain pending. |

When a level is changed:

1. Update the level table in this file.
2. Run only the relevant verification command for that level.
3. Record changed files and unresolved client decisions.
4. Mark a level complete only after its exit criteria pass.

## AI context and file-reading rules

Never read generated, dependency, binary, build, cache, or setup noise unless it is the exact file needed to solve a task.

Do not read or search:

- `frontend/node_modules/`
- `frontend/.next/`
- `frontend/out/`
- `frontend/build/`
- `frontend/coverage/`
- `frontend/.turbo/`
- `backend/__pycache__/`
- `backend/.venv/`, `backend/venv/`
- `backend/.pytest_cache/`
- `.git/`
- `.vscode/`
- `node_modules/`
- lockfiles unless dependency changes require them
- `old-files/ol.pkt`
- `old-files/python create_project.py.json`
- log files, coverage reports, npm caches, or generated bytecode

Read only relevant source files and documented configuration. Prefer:

- `frontend/src/app/`
- `frontend/src/components/features/`
- `frontend/src/components/ui/`
- `frontend/src/data/`
- `frontend/src/lib/`
- `frontend/src/types/`
- `backend/app.py`
- `backend/requirements.txt`
- `backend/.env.example`
- root and package README files

Do not inspect `old-files/` beyond a specific feature reference already named in the task. Do not copy legacy CSS or JavaScript wholesale.

## AI tool entry points

- Claude Code: read `CLAUDE.md`, then follow this file.
- Codex: read this `AGENTS.md` file.
- GitHub Copilot: read `.github/copilot-instructions.md`, then follow this file.
- These entry-point files must remain short pointers. Keep project rules centralized here to avoid conflicting instructions.
