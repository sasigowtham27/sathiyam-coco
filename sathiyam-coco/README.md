# Sathiyam Coco Products - MERN website

Dark-mode marketing site: React (Vite) + Express + MongoDB (optional).

## Run locally
    npm run install:all
    cp server/.env.example server/.env      # set MONGODB_URI (optional)
    cp client/.env.example client/.env      # set VITE_WHATSAPP_NUMBER (digits, with country code)
    npm run dev:server    # http://localhost:5000
    npm run dev:client    # http://localhost:5173

## Production
    npm run build && NODE_ENV=production npm start

## Edit before launch
- client/src/data/site.js   phone, email, address, copy
- client/.env               VITE_WHATSAPP_NUMBER
- server/data/products.js   product specs (also copy to client/src/data/products.js)

Without MONGODB_URI the API still runs: products come from seed data and inquiries are logged to the console.
