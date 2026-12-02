# Library Catalog — React Frontend

This is a ready-made Vite + React + Tailwind project for the Library
Book Management API. Everything is already written — you only need
to install dependencies and run it.

## Run it

1. Make sure your `library-api` backend is running (e.g. on
   `http://127.0.0.1:8001`) and that CORS is enabled in `app/main.py`.

2. In this folder, install dependencies:

   ```
   npm install
   ```

3. Start the dev server:

   ```
   npm run dev
   ```

4. Open the URL it prints, usually:

   ```
   http://localhost:5173/
   ```

5. In the app, check the small connection bar near the top — it
   shows the API address it's calling. Change it if your backend
   runs on a different port, then click "Reconnect".

## Project structure

```
library-frontend/
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.js
├── vite.config.js
└── src/
    ├── main.jsx           # React entry point
    ├── App.jsx            # renders LibraryCatalog
    ├── LibraryCatalog.jsx # the whole app (fetches from the API)
    └── index.css          # Tailwind directives
```
