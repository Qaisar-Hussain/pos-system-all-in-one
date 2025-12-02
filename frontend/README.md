# POS System Frontend

Next.js 14 PWA frontend for the Point of Sale system.

## Setup

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Configure environment variables:
```bash
# Create .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

3. Start development server:
```bash
npm run dev
# or
yarn dev
```

## Project Structure

```
frontend/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components (to be created)
├── public/                # Static assets
│   └── manifest.json      # PWA manifest
└── package.json           # Dependencies
```

## PWA Features

The app is configured as a Progressive Web App with:
- Service worker for offline support
- App manifest for installability
- Responsive design for mobile and desktop

