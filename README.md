# Premium Outdoor PDP

## Setup
- Node 18+
- npm install
- npm run dev

## Stack
- React 18
- TypeScript
- Vite
- SCSS Modules
- Context API
- localStorage

## Design decisions
- Used Context API because cart state is the only shared global concern.
- Used URL search params for color and size so the PDP is deep-linkable.
- Used local variant modeling on top of Fake Store API product data because the API does not provide full inventory by size/color. [web:4]

## Known trade-offs
- No full cart page; cart persistence is implemented but only reflected in PDP behavior.
- Reviews are static cards as requested.
- Zoom is desktop-only and disabled on touch devices.

## Scripts
- npm run dev
- npm run build
- npm run preview