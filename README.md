# i-emer — Frontend

Belső, vállalati intranet alkalmazás frontendje: tájékoztató bejegyzések
(**információ**), **toborzások** és **szavazások** közzététele, olvasási
visszaigazolása, kommentelése, valamint PDF/PPT riportok előállítása. Az
alkalmazás NTLM Windows-integrált azonosítás mögött fut, a jogosultságokat a
backend által küldött CASL-szabályok vezérlik.

Ez a mappa **csak a frontendet** tartalmazza. A hozzá tartozó Node/Express +
MongoDB backend külön részben található (`https://github.com/code-nogi/i_emer_backend`).

Az alkalmazás élő demo-ja az alábbi linken található: `https://hunmetdataapi.hu/i_emer`

## Tech stack

- **React 19** (ref-as-prop, React Compiler-barát — `eslint-plugin-react-hooks` v7)
- **Vite 8** (dev szerver + build)
- **React Router 8** (`createBrowserRouter`)
- **TanStack Query 5** (szerver-állapot: lekérdezések, mutationök, cache)
- **react-hook-form 7** (űrlapok és validáció)
- **styled-components 6** (stílus; a projekt `cqw`/`rem` egységeket használ)
- **@casl/ability 7** (jogosultságok; a szabályok a backendről, csomagolva érkeznek)
- **@react-pdf/renderer** (PDF riportok) + backend oldali **PPT** export
- **react-hot-toast** (értesítések)
- **Vitest + React Testing Library** (tesztek; jsdom környezet)

## Előfeltételek

- **Node.js 20.19+** vagy **22.12+** (a Vite 8 követelménye)
- Futó **backend** (alapértelmezésben `http://localhost:1188`)

> **Megjelenés:** a felület **nem reszponzív** — asztali használatra készült,
> és legalább **1024 px** széles képernyőn javasolt megjeleníteni (ez az
> `index.css`-ben `--body-min-width: 1024px`-ként van rögzítve). Ennél keskenyebb
> nézetben a layout elcsúszhat.

## Telepítés és indítás

```bash
npm install
npm run dev
```

A dev szerver alapértelmezésben a **http://localhost:5173** címen indul.

## Környezeti változók

A backend elérhetőségét a `VITE_API_ORIGIN` adja meg; ezt a
[`src/utilities/fetchfactory.mjs`](src/utilities/fetchfactory.mjs) olvassa ki
(és erre épül a csatolmány-URL és a PPT-export is).

| Változó           | Leírás                      | Alapértelmezés          |
| ----------------- | --------------------------- | ----------------------- |
| `VITE_API_ORIGIN` | A backend (API) origin címe | `http://localhost:1188` |

- A `.env` **nem titok**, verziózható. Minta: [`.env.example`](.env.example).
- Titkos értékek (ha lennének) a `.env.local`-ba kerüljenek (gitignore-olt).

## NPM scriptek

| Script             | Mit csinál                              |
| ------------------ | --------------------------------------- |
| `npm run dev`      | Fejlesztői szerver (HMR)                |
| `npm run build`    | Produkciós build a `dist/` mappába      |
| `npm run preview`  | A build helyi kiszolgálása ellenőrzésre |
| `npm run lint`     | ESLint az egész projekten               |
| `npm test`         | Tesztek watch módban (fejlesztéshez)    |
| `npm run test:run` | Tesztek egyszeri futtatása (CI-barát)   |

## Projektszerkezet

```
src/
├─ main.jsx            # Belépési pont (React DOM mount)
├─ App.jsx             # Router, QueryClient + MutationCache, Toaster
├─ AppLayout.jsx       # Alkalmazásváz: AbilityProvider, oldalsáv (aside) + Outlet
├─ pages/              # Route-szintű oldalak (Dashboard, Read*, Create*, Export*, Settings…)
├─ ui/                 # Megjelenítő komponensek
│  ├─ InfoContainer/   # Egy bejegyzés nézete (szekciók: General, Voting, Apply, Buttons, Comment…)
│  ├─ FormComponents/  # Újrahasznosított űrlapmezők (Text/Select/Radio/File/Group… Input)
│  ├─ TableComponents/ # Listák/táblázatok (InfoTable, TableRow, SortButton…)
│  ├─ ExportComponents/# PDF riport építő (PdfReportFactory)
│  └─ StyledComponents.jsx  # Központi styled-components készlet
├─ features/           # TanStack Query hookok (szerver-állapot)
│  ├─ useInfo.js / useRecruit.js / useVote.js / useComment.js / useConstant.js
│  └─ authentication/  # useUser, ability.js (unpackRules), AbilityContext + useAbility
├─ services/           # API réteg
│  ├─ fetchfactory.mjs # Közös fetch wrapper (hibák, 401, timeout, FormData)
│  ├─ basicApiFunctions.js  # Általános CRUD + close/reopen/read/apply/PPT
│  └─ apiInfo.js / apiRecruit.js / apiVote.js / apiUser.js / apiComment.js / apiConstant.js
├─ utilities/          # helperfunctions.jsx (dátum, ikonok, csatolmány-URL…)
├─ icons/              # SVG ikon-komponensek (+ avatars/ felhasználói ikonok)
└─ test/               # Teszt-setup (jest-dom matcherek, cleanup)
```

A tesztek a tesztelt fájl mellett élnek, `*.test.js(x)` néven (pl.
`src/utilities/helperfunctions.test.js`). A Vitest beállítása a gyökérben lévő
[`vitest.config.js`](vitest.config.js)-ben van (külön a `vite.config.js`-től).

## Architektúra és adatáramlás

A rétegek egyirányban hívják egymást:

```
Komponens (ui/pages)
   └─ feature hook (features/use*.js — useQuery / useMutation)
        └─ service (services/api*.js → basicApiFunctions.js → fetchfactory.mjs)
             └─ backend REST API  (/api/v1/…)
```

- **Lekérdezések / cache:** a `features/use*` hookok adják a `useQuery`/`useMutation`
  párokat. A cache-kulcsok szétválasztják a nyitott és lezárt listákat
  (pl. `["infos"]` vs. `["closedInfos"]`) és a részletezőt (`["info", id]`).
  Mutation után a hook a megfelelő kulcsokat invalidálja.
- **Globális hibakezelés:** minden mutation hibája egy helyen jelenik meg
  toast-ként — `App.jsx` `MutationCache.onError`. Az egyes hookoknak emiatt nem
  kell saját `onError`-t írniuk csak a toasthoz.
- **fetchfactory:** egységes kérés-wrapper (timeout, `credentials: "include"`,
  FormData-kezelés, a 401 azonosítási hiba explicit kezelése).

## Azonosítás és jogosultságok

- A bejelentkezett felhasználót a `GET /users/me` adja; a frontend az
  [`useGetCurrentUser`](src/features/authentication/useUser.js) hookkal kéri le.
- A backend a válaszban **becsomagolt CASL-szabályokat** (`abilityRules`) küld;
  ezeket az [`ability.js`](src/features/authentication/ability.js) `unpackRules`-szal
  oldja fel, és az [`AbilityProvider`](src/features/authentication/AbilityContext.jsx)
  teszi elérhetővé.
- Komponensben: `const ability = useAbility();` majd pl.
  `ability.can("update", subject("Document", document))`.

## Tesztelés

A tesztek **Vitest**-tel futnak, jsdom környezetben, **React Testing Library**-vel
a komponensekhez.

```bash
npm run test:run     # egyszeri futás (CI)
npm test             # watch mód
```

- Beállítás: [`vitest.config.js`](vitest.config.js) (`jsdom`, globális
  `describe/it/expect/vi`, automatikus JSX runtime), közös setup:
  [`src/test/setup.js`](src/test/setup.js) (jest-dom matcherek + `cleanup`).
- Minta a tiszta logikára: [`src/utilities/helperfunctions.test.js`](src/utilities/helperfunctions.test.js).
- Minta komponensre (mockolt hookok/ability): [`src/ui/InfoContainer/ButtonSection.test.jsx`](src/ui/InfoContainer/ButtonSection.test.jsx).

## Build és deploy

```bash
npm run build      # → dist/
```

Éles/demó környezetben a `VITE_API_ORIGIN`-t a **build idején** kell a valós API
címére állítani (pl. `VITE_API_ORIGIN=https://<api-cím>`), mert a Vite a
`VITE_`-előtagú változókat beépíti a bundle-be. A statikus `dist/` bármely
statikus tárhelyre (pl. Vercel/Netlify) kitehető; a backend CORS-origin
beállítását a frontend címére kell állítani.
