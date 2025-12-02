# PWA Point of Sale System

A modern, headless Point of Sale (POS) system built with Next.js, FastAPI, Prisma, and Vercel Postgres.

## Architecture

- **Frontend**: Next.js 14 with PWA support
- **Backend**: FastAPI (Python)
- **Database**: Vercel Postgres
- **ORM**: Prisma
- **State Management**: Zustand
- **API Client**: Axios

## Project Structure

```
pwa-pos-system/
├── frontend/          # Next.js PWA frontend
├── backend/           # FastAPI backend
├── shared/            # Shared TypeScript types and utilities
├── public/            # Static assets
├── store/             # Zustand state management stores
└── services/          # API client services
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm/yarn
- Python 3.10+
- Vercel Postgres database (or PostgreSQL)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up Prisma:
```bash
pip install prisma
prisma generate
```

5. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your database URL and other settings
```

6. Run database migrations:
```bash
prisma migrate dev
```

7. Start the FastAPI server:
```bash
python main.py
# Or with uvicorn: uvicorn main:app --reload
```

The API will be available at `http://localhost:8000`
API documentation at `http://localhost:8000/api/docs`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Configure environment variables:
```bash
# Create .env.local
NEXT_PUBLIC_API_URL=http://localhost:8000
```

4. Start the development server:
```bash
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`

## Features

- ✅ Headless architecture (frontend/backend separated)
- ✅ API-first development
- ✅ PWA support (offline capability)
- ✅ Type-safe with TypeScript
- ✅ State management with Zustand
- ✅ RESTful API with FastAPI
- ✅ Database ORM with Prisma

## Development

### API Development

The backend follows API-first development principles. All endpoints are documented using OpenAPI/Swagger.

### Database Migrations

```bash
cd backend
prisma migrate dev --name migration_name
```

### Type Generation

Shared types are defined in the `shared/` directory and can be imported in both frontend and backend.

## Deployment

### Backend Deployment

Deploy the FastAPI backend to your preferred hosting (Railway, Render, AWS, etc.)

### Frontend Deployment

Deploy the Next.js frontend to Vercel:

```bash
cd frontend
vercel
```

### Database

Use Vercel Postgres or configure your PostgreSQL connection string in the backend `.env` file.

## License

MIT

