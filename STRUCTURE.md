# Al-ucaaz Frontend — Structure Conventions

Ye document frontend code ki placement aur naming conventions ka source of
truth hai. Structure adoption phases (S1–S4, 2026-12-02) ke sath ye
conventions lagu hoti hain; jo cheez abhi code me nahi hai wo **S2+** se
mark hai — use current reality samajh kar na parhen.

## Current layout (S4 ke baad — S2/S3 mukammal, quality gates lagi)

```
src/
  pages/            Route screens (Index = homepage, FROZEN)
    admin/          S2 admin re-export shims (asal code features/admin me)
  features/         Feature boundaries (S2 se; har feature: components/, screens/, index.ts)
    product/        ProductCard, ProductGrid, QuickView, Recommendations,
                    grid-columns, SizeGuide (+ data/sizeGuide.ts),
                    ProductDetail screen (S2a, SizeGuide S2b)
    catalog/        Shop/Category/Search screens, data/products.ts
                    (dummy catalog), data/catalog-adapter.ts (S3
                    adapter boundary), hooks/use-catalog.ts (S3 data
                    hooks), types.ts (Product, ProductVariant,
                    Category) (S2b)
    cart/           Cart + Wishlist screens, CartDrawer, store/
                    (cart + wishlist Zustand stores), types.ts
                    (CartItem, WishlistItem, Order), data/orders.ts
                    (dummyOrders), data/orders-adapter.ts (S3) (S2c)
    checkout/       Checkout screen (S2c)
    account/        Auth + UserDashboard screens, store/auth.ts (auth
                    Zustand store, persist key al-ucaaz-auth),
                    components/Guards.tsx (route guards),
                    hooks/use-require-auth.ts, types.ts (User,
                    UserRole, TokenPair, AuthResponse) (S2d)
    admin/          Admin screens (Dashboard, Products, Orders, Users,
                    Roles, AuditLogs, Placeholder), components/
                    AdminLayout.tsx + ProductForm.tsx (S3 pattern,
                    wiring P4/P1 par), hooks/use-admin-lists.ts (S3
                    React Query pilot), product-form.ts (S3 schema +
                    mapping), admin-menu.ts (menu config),
                    types.ts (Permission, Role, AuditLog, Coupon,
                    UploadResult) (S2 admin)
  components/
    product/        S2a re-export shims (asal code features/product me)
    layout/         Layout, Header, Footer (+ CartDrawer S2c shim;
                    asal component features/cart me)
    ui/             Shared primitives (FormField, skeletons, sonner, tooltip)
    auth/           S2d re-export shims (asal guards features/account me)
    night-suit/     S2b re-export shims (asal SizeGuide features/product me)
    SEO.tsx, ErrorBoundary.tsx   (components root)
  routes/           Route configuration arrays (storefront / admin / notFound)
  api/              Per-domain API services (auth, users, rbac, audit, uploads)
  store/            Sirf re-export shims (auth S2d, cart/wishlist S2c;
                    asal stores features/*/store me)
  lib/              api-client, env, format, utils, validators,
                    query-client (QueryClient factory, S3),
                    query-keys (cache-key factories, S3)
  hooks/            S2d re-export shim (asal hook features/account/hooks me)
  data/             S2b re-export shims (asal data features/*/data me)
  constants/        Site constants (barrel: index.ts)
  types/            Shared types (barrel: index.ts; catalog + cart +
                    account + admin types yahan se re-export hote hain;
                    Paginated shared hai, yahin rehta hai)
  test/             Vitest tests
  main.tsx          Client entry
  prerender-entry.tsx  SSR prerender entry (build-time only)
```

## Placement rules

- **Nayi screen** → mutaliqa feature ki `screens/` (feature na ho to
  `src/pages/`; admin screen → `src/features/admin/screens/`), aur route
  `src/routes/index.ts` ki munasib array me add karen.
- **Naya component** → sab se qareebi existing folder: product se mutaliq
  → `features/product/components/`, cart se mutaliq →
  `features/cart/components/`, shared primitive → `components/ui/`,
  layout → `components/layout/`. Feature-specific component jo sirf ek
  page use kare, filhal page ke sath rakhen. **S2 (mukammal):** code
  `src/features/{catalog,product,cart,checkout,account,admin}/` me feature
  folders me move ho gaya hai (product S2a, catalog S2b, cart/checkout
  S2c, account S2d, admin S2 admin sub-phase me). Wishlist cart
  feature me hai — cart+wishlist ek hi shopping-state family hain aur
  stores sath rehte hain. Account feature me auth store, route guards
  aur `use-require-auth` hook bhi hain — teeno sirf auth store par
  depend karte hain; `src/api/auth.ts` S3 tak `src/api/` me rahega.
  Catalog domain types
  `features/catalog/types.ts` me, cart domain types
  (CartItem/WishlistItem/Order) `features/cart/types.ts` me aur
  account domain types (User/UserRole/TokenPair/AuthResponse)
  `features/account/types.ts` me aur admin domain types (Permission,
  Role, AuditLog, Coupon, UploadResult) `features/admin/types.ts` me
  hain; `src/types` sab ko re-export karta hai taake cross-feature
  imports (homepage, purane paths, api layer) na tooten. Paginated
  shared hai, `src/types` me hi rehta hai. Dummy catalog data
  `features/catalog/data/` me aur dummy orders
  `features/cart/data/orders.ts` me hain (P1/P3 par API se badlenge).
  Persist keys (`al-ucaaz-cart`, `al-ucaaz-wishlist`, `al-ucaaz-auth`,
  `al-ucaaz-refresh-token`) kabhi na badlen —
  purani saved state toot jayegi. Move ke waqt purane path par
  re-export shim chhorein taake zip handover me manual deletion na lage;
  feature ke andar imports relative, bahar se feature barrel
  (`@/features/product`) — lazy screens hamesha direct path se.
- **Nayi API call** → `src/api/` ki domain file (nayi domain ho to nayi
  file), hamesha `src/lib/api-client.ts` ke `api`/`uploadFile` se. Direct
  `fetch` components/pages me nahi. Har service function ke request/
  response named types hote hain (`SignupParams`, `ListUsersParams`,
  `MessageResponse` waghera — S3); `any` service layer me nahi.
- **Naya global state** → mutaliqa feature ke `store/` me Zustand store
  (cart/wishlist `features/cart/store/` me, auth
  `features/account/store/` me hain); `src/store/` ab sirf re-export
  shims rakhta hai. Server state (API data) store me nahi — React
  Query hooks feature ke `hooks/` me (S3 se, neeche dekhen).
- **Shared helper/validation** → `src/lib/` (format, validators, utils).
- **Env var** → sirf `src/lib/env.ts` se parhen; type `src/vite-env.d.ts`
  ke `ImportMetaEnv` me add karen. `import.meta.env` kahin aur direct
  nahi. Yaad rahe: Vite env build-time bake hoti hai.

## API/state layering (S3)

- **Query keys** sirf `src/lib/query-keys.ts` se: har feature ka
  factory (`catalogKeys`, `orderKeys`, `userKeys`, `rbacKeys`,
  `auditKeys`) — `all` root, `lists()` prefix, `list(params)`,
  `detail(id)`/`product(slug)`. Params hamesha aakhir me ek object.
  String keys kahin aur na likhen; nayi query = pehle yahan key.
- **QueryClient** `src/lib/query-client.ts` ke `createQueryClient()`
  se banta hai (App + prerender dono). Defaults: staleTime 5 min,
  retry 2, refetchOnWindowFocus false.
- **React Query pilot (S3):** sirf admin lists
  (`features/admin/hooks/use-admin-lists.ts` — products, orders,
  users, roles, permissions, audit-logs). Live lists
  behavior-preserving options rakhti hain (`retry: false`,
  `staleTime: 0`, `gcTime: 0` — har mount par fetch + skeleton, error
  par fori toast, bilkul S3 se pehle jaisa); P1/P4 par staleTime tune
  hoga. Dummy lists `initialData` adapter se leti hain (koi loading
  flash nahi). Mutations abhi imperative API calls hain; list refresh
  `refetch()`/`setQueryData` se hota hai. Admin Dashboard S3 me pilot
  se bahar hai (apni imperative fetch rakhta hai).
- **Dummy adapters:** screens dummy data seedha import nahi kartin.
  Catalog: `features/catalog/data/catalog-adapter.ts`
  (`CatalogAdapter` interface + `catalogAdapter` swap point) aur
  hooks `features/catalog/hooks/use-catalog.ts` (`useProducts`,
  `useCategories`, `useProductBySlug`, `useCategoryBySlug`,
  `useProductsByCategory`). Orders: `features/cart/data/
  orders-adapter.ts`. Customer hooks aaj synchronous hain (pehli
  paint + prerender bilkul pehle jaisi); P1 par hooks `useQuery` par
  shift honge aur adapter API-backed hoga — screens nahi badlengi.
  Event handlers (render se bahar) adapter seedha istemal kar sakte
  hain (masalan Auth ka pending-cart lookup). Homepage frozen hai —
  wo purani `@/data/products` shim se chalti rehti hai. Dummy data
  files (`data/products.ts`, `data/orders.ts`) byte-identical rehti
  hain; build scripts `data/products.ts` ko path + export markers se
  parhte hain, is liye wo file move/rename na karen.
- **ProductForm pattern (S3):** `features/admin/components/
  ProductForm.tsx` + `features/admin/product-form.ts` (zod schema,
  `productToFormValues`, `formValuesToProductDraft`, `slugify`).
  Ek hi form create/edit ke liye (`initialData` + `isEditMode`).
  S3 me screen se wired nahi — Add/Edit modal + API save P4/P1 par
  hoga (wiring visible behavior badlegi). Schema/mapping tests
  `src/test/product-form.test.ts` me hain.
- **PermissionGate** abhi nahi — P4 ke sath ayega (S3 me nahi bana).

## Naming

- Component files: `PascalCase.tsx` (masalan `ProductCard.tsx`).
- Non-component modules: `kebab-case.ts` (masalan `api-client.ts`,
  `admin-menu.ts`, `grid-columns.ts`). Purani files jo is se hatt kar hain
  (masalan `FormField.tsx` component hai — theek hai) unhe sirf naam ke
  liye rename na karen; nayi files convention par rakhen.
- Folders: `kebab-case` (masalan `night-suit/`). **S2+:** feature folders
  bhi kebab-case (`features/catalog/`).
- Hooks: `use-*.ts` file, `useX` function.
- Types/interfaces: `PascalCase`; shared types `src/types/` me.

## Import rules (barrels)

- Har shared folder ki public surface uska `index.ts` barrel hai:
  `components/product`, `components/layout`, `components/ui`,
  `components/auth`, `components/night-suit`, `api`, `store`, `lib`
  (plus pehle se mojood `constants`, `types`). Har feature ki public
  surface bhi uska barrel hai: `@/features/product`,
  `@/features/catalog`, `@/features/cart`, `@/features/checkout`,
  `@/features/account` —
  feature ke andar imports relative, dusri feature se barrel ke zariye.
- **Bahar se** import barrel se karen: `@/components/product`,
  `@/store`, `@/lib`, `@/api` — deep path (`@/lib/format`) nahi.
- **Folder ke andar** apni hi folder ki file direct relative import se
  (`./QuickView`) — apne barrel se kabhi nahi (circular import ka risk).
- **Lazy routes screens ko direct import karen** (`lazy(() =>
  import("../pages/Shop"))`), page barrels se nahi — warna sibling
  screens ek hi chunk me kheench jati hain.
- Ek hi alias hai: `@/*` → `src/*`. Naye aliases na banayen.

## Routes & guards

- Route definitions `src/routes/index.ts` me hain (lazy screens `src/routes/screens.ts` me):
  `storefrontRoutes` (Layout wrapper ke andar), `adminRoutes`
  (`/admin` parent ke andar), `notFoundRoute` (catch-all).
- Guards `src/features/account/components/Guards.tsx` me hain (S2d;
  `@/components/auth` barrel compatibility ke liye re-export karta hai)
  aur route config me
  element ke gird lagte hain: login-zaroori → `ProtectedRoute`,
  admin area → `StaffRoute` (parent par), sirf super_admin →
  `SuperAdminRoute`. Naya protected route ho to guard config me hi lagayen.
- Admin sidebar `src/pages/admin/admin-menu.ts` ke data se render hota
  hai (label/icon/href/`superAdmin` flag). Naya admin page = route
  `adminRoutes` me + menu item `adminNavGroups` me. **P4:** PermissionGate
  component ayega; tab tak `superAdmin` flag hi permission marker hai.
- `src/prerender-entry.tsx` SSR ke liye storefront paths ki static copy
  rakhta hai (lazy + `renderToString` sirf fallback deta hai). Storefront
  route add/change karte waqt wahan bhi update karen, warna prerendered
  HTML purani rahegi.

## Homepage freeze

`src/pages/Index.tsx` **FROZEN** hai — byte-identical rehti hai, import
lines sameet. Jo component homepage import karti hai wo move ho to purane
path par re-export shim chhorein (**S2** ka tareeqa), homepage file ko
haath na lagayen. Har phase me homepage ka sha256 proof report me jata hai.

## Quality gates (S4)

- `npm run validate` = format:check + lint + typecheck (`tsc -b --force`,
  hamesha fresh — purana incremental cache ghalat zero nahi dikha sakta) +
  test + build. Koi bhi change "done" nahi jab tak validate green na ho
  **aur** mutaliqa flows browser me click karke verify na hon.
- **TypeScript strict ON hai** (`tsconfig.app.json`: `strict: true`,
  noUnusedLocals/Parameters, noFallthroughCasesInSwitch). S4 me ye flip
  zero code change par hua — poora strict family ek sath on karne par
  errors 0 thay. `noUncheckedIndexedAccess` abhi OFF hai (strict ka hissa
  nahi; uski 38 fixes customer screens ko chhooti hain — alag faisla).
  Naye code me `any` se bachen (S3 ke baad `src/api` + service layer me
  `any` zero hai).
- **Prettier** (`.prettierrc.json`, printWidth 100) code/config files ka
  format hai: `npm run format` likhta hai, `npm run format:check` gate
  hai. `.prettierignore` me homepage (`src/pages/Index.tsx`, FROZEN) aur
  dummy data files (`features/catalog/data/products.ts`,
  `features/cart/data/orders.ts`, `features/product/data/sizeGuide.ts`)
  hain — ye byte-identical rehti hain, inhe format na karen.
- **ESLint** (`eslint.config.js`): `src/` par type-checked rules
  **warn-mode** me hain (S4 par 35 type-aware warnings + 1 purani sonner
  warning; fixes behavior-touching phase ke liye deferred hain — nayi
  warning add na karen). `@typescript-eslint/no-unused-vars` error hai.
  Root tooling configs non-type-checked recommended set par lint hoti hain.
- **Husky + lint-staged:** pre-commit par staged files par Prettier +
  ESLint, pre-push par typecheck + tests. Merge ke baad ek dafa
  `npm install` chalane se `prepare` script hooks laga deti hai.
- **CI** (`.github/workflows/ci.yml`): har pull request aur development
  push par format:check + lint + typecheck + tests + build. Deploy
  workflow (`deploy.yml`, main-only) is se alag aur untouched hai.
- **No dead scaffolds:** jo file/folder/dependency add ho, usi phase me
  istemal bhi ho; istemal na ho to usi phase me delete karen. Khali
  scaffolds (khali i18n, unused providers) is codebase me nahi rehte.
- Design tokens `src/index.css` + `tailwind.config.ts` me hain
  (`DESIGN_SYSTEM.md` reference hai) — naya rang/spacing token se len,
  hardcode na karen.

## Phase discipline

- Structure changes phases me hote hain (S1 foundations → S2 feature
  moves → S3 API/state → S4 quality gates). Har phase: behavior
  preserve, before/after browser captures (482/768/1440), gates green,
  flat zip + report, phir **STOP** — agla phase owner ki approval ke baad.
- Zip handover sirf add/overwrite karta hai, delete nahi karta: file
  rename/delete ho to report me manual deletion step saaf likhen.
- Nayi dependency owner ki alag approval ke baghair nahi. Deploy model
  (S3 + CloudFront, main-only workflow) structure phases me nahi badalta.
