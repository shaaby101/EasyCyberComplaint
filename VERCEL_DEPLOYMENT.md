# Deploying SAHAYA to Vercel

This repository deploys the Vite frontend as static assets and the Express API as a Vercel Function in one project. The frontend calls the API at the same origin in production; local development can continue to run Vite and the backend separately.

## Deploy

1. Import this repository into Vercel and keep the project root set to the repository root.
2. Use Node.js 20 or newer. The Vercel build command is configured as `npm run build`.
3. Add `GROQ_API_KEY` to the Vercel project's Environment Variables for each environment where AI voice extraction should be enabled. Do not commit the key or add it to frontend (`VITE_`) variables.
4. Deploy. The root Express app serves the `/api/*` routes, and Vercel serves the Vite build from `public/`.

No `FRONTEND_ORIGIN` setting is needed for same-origin frontend/API requests. Set it only if a separately hosted frontend must call this API from another origin.

## Local checks

Run `npm install` from the repository root so npm installs both the frontend and backend workspace dependencies. Then run:

```powershell
npm run build
npm test
npm --prefix backend test
```

For local development, run `npm run dev` and `npm --prefix backend run dev` in separate terminals. The local frontend continues to use `http://localhost:5000/api`.
