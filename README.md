# User Management UI (React + TypeScript + Vite)

A simple user management frontend using React Query and Tailwind CSS with CRUD against JSONPlaceholder. It demonstrates query caching, optimistic updates, reusable components (Modal, Button, UserForm, Table, Pagination), and responsive design.

## Tech Stack
- React + TypeScript (Vite)
- @tanstack/react-query for data fetching and cache
- Axios for HTTP
- Tailwind CSS for styling

## Getting Started
1) Install dependencies
```
npm install
```

2) Run the app
```
npm run dev
```
Open the Local URL printed in the terminal.

## Features
- Fetch and display users in a responsive table
- Create, Update (via modal), and Delete users
- Client-side search and pagination
- Optimistic updates to reflect changes instantly
- Success and error messages

## Project Structure
- `src/api/` API client and React Query hooks
- `src/components/` Reusable UI (Modal, Button, UserForm, UserTable, Pagination, etc.)
- `src/types/` Shared TypeScript types
- `src/App.tsx` Composition of features

## Notes
- API base: `https://jsonplaceholder.typicode.com/users`
- JSONPlaceholder returns dummy responses; optimistic updates keep the UI responsive while we still invalidate queries to re-sync.
