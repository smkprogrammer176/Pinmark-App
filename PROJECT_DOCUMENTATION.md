# AI Bookmark MVP Documentation

## Overview
This project is an AI Bookmark Manager MVP built with Next.js 16 and Prisma. It allows users to add, view, search, favorite, and delete bookmarks. Metadata extraction is used to populate bookmark titles and favicons automatically.

## Core Functionality
- Add bookmarks by URL through a client form.
- Save bookmarks to a PostgreSQL database using Prisma.
- Fetch bookmark metadata from the provided URL.
- Display bookmarks in a list with title, URL, favicon, and relative creation time.
- Toggle bookmarks as favorites.
- Delete bookmarks.
- Filter bookmarks by:
  - `All Bookmarks`
  - `Favorites`
  - `Recent`
- Search bookmarks by title or URL.
- Responsive sidebar for mobile and desktop view switching.
- Dark mode toggle saved in local storage.

## Tech Stack
- Next.js 16
- React 19
- TypeScript
- Prisma ORM
- PostgreSQL (via `DATABASE_URL` environment variable)
- Tailwind CSS v4
- Shadcn UI components
- Sonner toast notifications
- JSDOM for metadata extraction
- lucide-react icons
- date-fns for relative timestamps

## Project Structure
- `app/page.tsx` - Main client page that renders the navbar and bookmarks page.
- `app/api/bookmarks/route.ts` - API route for bookmark CRUD operations.
- `components/bookmarks/` - Bookmark page and list components.
  - `add-bookmark-form.tsx` - URL input and POST request to create a bookmark.
  - `bookmark-list.tsx` - Search, filtering, and rendering bookmark cards.
  - `bookmark-card.tsx` - Bookmark display, favorite toggle, and delete actions.
  - `bookmarks-page.tsx` - Parent page orchestrating data fetch, state, and sidebar.
- `components/layout/` - Layout components.
  - `navbar.tsx` - Top bar with app title, sidebar toggle, and theme switch.
  - `sidebar.tsx` - View navigation panel.
- `lib/prisma.ts` - Prisma client initialization.
- `prisma/schema.prisma` - Database model definition.

## API Endpoints
### `POST /api/bookmarks`
- Accepts JSON `{ url: string }`
- Normalizes URL to include `https://` if missing.
- Fetches page HTML and extracts title metadata using JSDOM.
- Uses Google favicon service as a favicon fallback.
- Creates a new bookmark record in the database.

### `GET /api/bookmarks`
- Returns all bookmarks ordered by latest first.

### `PATCH /api/bookmarks`
- Accepts JSON `{ id: string, favorite: boolean }`
- Updates the bookmark's `favorite` status.

### `DELETE /api/bookmarks?id=<id>`
- Deletes the bookmark with the given ID.

## Database Schema
Defined in `prisma/schema.prisma`:
- `Bookmark`
  - `id: String` - Primary key using `cuid()`
  - `url: String`
  - `title: String`
  - `favicon: String?`
  - `favorite: Boolean` - Defaults to `false`
  - `createdAt: DateTime` - Defaults to current timestamp

## Run Instructions
1. Install dependencies:
   ```bash
   npm install
   ```
2. Set the `DATABASE_URL` environment variable for PostgreSQL.
3. Run Prisma migrations or generate client if needed:
   ```bash
   npx prisma generate
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`

## Notes
- The app uses client-side state and fetches data from the API on initial load.
- The UI includes skeleton loading states while bookmarks are fetched.
- Error handling shows user-friendly messages for fetch failures.
- Theme preference is persisted with `localStorage`.
- The bookmark form will save even if metadata fetch fails, using the URL hostname as a fallback title.

## Completed Work Summary
- Built a bookmark manager MVP with a working Next.js frontend and API.
- Implemented bookmark creation, metadata fetching, display, search, filtering, favorites, and delete.
- Added responsive layout with mobile sidebar behavior.
- Added dark mode support.
- Configured Prisma schema for bookmark storage.
- Integrated toast notifications for user actions.
