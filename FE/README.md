# RouteOpt React Frontend (CE3)

This is the React conversion of the original CE1 interface. Its existing design and CSS have been retained. It uses the CE2 backend for authentication, stops, saved stop sets, route optimization and route history.

## Run in development

1. Start the backend from `../CE2` (`npm install`, configure `.env`, then `npm run dev`).
2. In this folder, run:

```bash
npm install
npm run dev
```

Vite runs at `http://localhost:3000` and proxies `/api` requests to `http://localhost:5000`.

## Build

```bash
npm run build
```

The generated `dist/` folder is served by CE2 when the backend starts in production.

For a separately hosted frontend, set `VITE_API_URL` to the backend API base URL, including `/api`, before building. See `.env.example`.
