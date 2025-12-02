# Quick Setup Guide

## Initial Setup Steps

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Install Prisma CLI
pip install prisma

# Generate Prisma client
prisma generate

# Set up environment
cp .env.example .env
# Edit .env with your Vercel Postgres connection string

# Run migrations
prisma migrate dev --name init

# Start server
python main.py
```

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies 
npm install

# Set up environment
# Create .env.local with:
# NEXT_PUBLIC_API_URL=http://localhost:8000

# Start development server
npm run dev
```

### 3. Database Setup (Vercel Postgres)

1. Create a Vercel Postgres database in your Vercel dashboard
2. Copy the connection string
3. Add it to `backend/.env` as `DATABASE_URL`

## Project Structure Overview

- **frontend/**: Next.js 14 PWA application
- **backend/**: FastAPI REST API
- **shared/**: Shared TypeScript types and utilities
- **store/**: Zustand state management stores
- **services/**: API client services
- **public/**: Static assets

## Next Steps

1. Implement authentication endpoints in `backend/app/routers/`
2. Create product management endpoints
3. Build sales/checkout endpoints
4. Create React components in `frontend/app/`
5. Connect frontend to backend via services

## Development Tips

- Backend API docs: http://localhost:8000/api/docs
- Frontend: http://localhost:3000
- Use shared types from `shared/types/` for consistency
- API client is configured in `services/apiClient.ts`

