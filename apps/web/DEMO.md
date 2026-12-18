# TijarahJO portfolio demo

The existing React application can run without the .NET API or database. All records are fictional. Buyer and Seller are personas using the existing User role; Admin uses the existing Admin role. This classifieds demo has no checkout or payments.

## Run locally

From `apps/web`, run `npm ci` followed by `npm run dev:demo`.
For the deployed build, run `npm run build:demo` and `npm run preview`.
The ordinary `npm run build` retains the backend application unless `VITE_DEMO_MODE=true` is supplied.

## Walkthrough

1. Open the demo as Lina, a regular marketplace user. Explore 48 listings across 15 bilingual categories.
2. Save a favorite, compare products, send a message, or create a listing.
3. Log out from the account menu. Guest mode and explicit logout survive refreshes. Select **Sign In** and **Sign in with demo account** to return.
4. To explore moderation, use `admin@demo.example` with the fictional password `Demo123!` on the sign-in page. The other sample logins are `buyer@demo.example` and `seller@demo.example`.
5. **Reset demo** restores the sample records and removes any uploaded images.

## Persistence and boundaries

- Structured data uses localStorage key `tijarahjo_demo_v1`; uploaded images use the `tijarahjo-demo-images` IndexedDB database. Data belongs to the current browser/origin, not a shared server.
- Requests enter the demo adapter before fetch, CSRF or token refresh. Unsupported endpoints return an explicit error; they never fall through to the backend.
- Demo startup updates old catalogs in place and preserves account activity. Login and logout use the usual app session controls.
- Requests are serialized to avoid lost updates from parallel writes. A storage quota failure falls back to memory for the current page.
- Google sign-in, registration, email/security operations, live AI/video recommendations and live directions are unavailable. Categories, roles, locations, banners and system settings are read-only. Chat replies are simulated text.
- The 48 listings and 15 category tiles each use a distinct illustrative [Pexels photograph](https://www.pexels.com/license/). Photo IDs in `src/demo/seed.ts` identify the source at `https://www.pexels.com/photo/{id}/`. Vercel bundles the photos at build time. Local builds use the CDN unless `BUNDLE_DEMO_PHOTOS=1` is set.
- Demo builds disable the PWA service worker and remove old registrations on startup.

## Vercel configuration

Use repository `Zaid-22/TijarahJO` and a demo project/preview:

| Setting | Value |
| --- | --- |
| Root directory | `apps/web` |
| Framework | Vite |
| Install command | `npm ci` |
| Build command | `npm run build:demo` |
| Output directory | `dist` |

`vercel.json` sets the build command and SPA fallback for direct routes such as `/post/2`, `/profile`, `/chat/2` and `/admin`. No database, Google or AI keys are required. Keep real backend secrets out of the demo project. Test the preview before assigning a production alias.

## Validation

Run `npm run test:demo`, `npm run test:all`, `npm run lint` and `npm run build:demo`.
The demo suite covers session startup, guest mode, explicit logout, catalog migration, unique photos, category filters, listing changes, permissions, chat, favorites, moderation, reset, and storage recovery.
