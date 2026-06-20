# Irish Bills Dashboard

A single-page application for browsing, filtering and bookmarking legislation published through the [Oireachtas Open Data API](https://api.oireachtas.ie/).

## Features

- Paginated table of all published bills (~6,000 records)
- Filter by bill type (Public / Private) with progressive scan pagination
- Click any row to open a detail modal showing the English and Irish title
- Star bills to save them to a personal Favourites tab (session-persisted)

## Tech stack

|                                                                                 |                              |
| ------------------------------------------------------------------------------- | ---------------------------- |
| [React 19](https://react.dev/) + TypeScript                                     | UI and type safety           |
| [Material UI v9](https://mui.com/)                                              | Component library            |
| [TanStack Query](https://tanstack.com/query)                                    | Server-side pagination cache |
| [Zustand](https://zustand-demo.pmnd.rs/)                                        | Favourites state management  |
| [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) | Unit and component tests     |
| Vite, ESLint, Prettier, Husky, lint-staged                                      | Tooling                      |

## Getting started

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command          | Description              |
| ---------------- | ------------------------ |
| `npm run dev`    | Start development server |
| `npm run build`  | Production build         |
| `npm test`       | Run all tests            |
| `npm run lint`   | ESLint check             |
| `npm run format` | Prettier format          |

---

## Bill type filtering — design decisions

### The API constraint

The Oireachtas API supports pagination via `skip` and `limit` query parameters and returns an exact `billCount` in every response. However, it does **not** expose a server-side filter for `billType`. All ~6,000 bills are mixed together in the API's natural order, so filtering by Public or Private must be done on the client.

### Why "fetch everything" doesn't work

The naive approach — fetch all records upfront and filter locally — has an obvious scalability problem. At ~6,000 bills today it takes several seconds and ~2 MB of JSON. At 60,000 it would take tens of seconds. The implementation should not assume the dataset stays at its current size.

### Progressive incremental scan

The chosen approach fetches only as many API batches as needed to fill the requested page, then stops:

```
User requests page 1 (10 items)
  → fetch batch of 1,000 from API offset 0
  → filter for matching billType → found 12 matches
  → return first 10, cache the rest, store cursor at offset 1,000
  → render page 1 immediately

User navigates to page 2
  → cache already has 12 matches, need 20 for page 2
  → fetch next batch from offset 1,000
  → found 15 more matches → total 27 cached
  → return items 11–20, advance cursor
```

The scan cursor (`nextApiSkip`) is stored in a `useRef`-backed session cache keyed by bill type. This means:

- Each bill type maintains its own independent scan cursor
- Switching between Public and Private never re-scans what was already fetched
- Navigating back to a previously seen page is served from cache instantly, with no network request

### Pagination UX during scan

Because the total number of matching bills is not known until the scan is complete, the UI adapts:

- **While scanning:** displays `N+ (scanning…)` and hides the "Last page" button to avoid showing a number that will change
- **After scan completes:** switches to standard numbered pagination with exact count and "Last page" button

For Private bills (~28 records), the scan completes in a single API call and the transition is near-instant. For Public bills (~5,970 records), the first page is visible immediately and the count resolves as the user navigates.

### Why not React Query for filtered mode?

TanStack Query manages the unfiltered mode well: each page maps to a stable query key `['legislation', 'page', page, pageSize]` and the library handles caching, background refetching and `keepPreviousData` automatically.

Filtered mode has a fundamentally different access pattern — the scan cursor is mutable state that grows with each navigation step and does not map to a stable, declarative query key. Forcing this into React Query would require either re-fetching from the start on every page change (defeating the cache) or storing the cursor outside Query state anyway. A `useRef`-backed cache managed by a `useEffect` is the more honest model for this problem.

### Scalability

The batch size is a single constant (`FILTER_SCAN_BATCH = 1000`). Increasing it trades bandwidth for fewer round-trips; decreasing it makes first-page latency lower at the cost of more requests for later pages. If the API ever adds a server-side `billType` filter, the entire `scanForFilteredBills` function can be replaced with a single direct query and the rest of the application is unchanged.
