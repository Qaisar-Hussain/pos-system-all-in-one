# POS System Backend

FastAPI backend for the Point of Sale system.

## Setup

1. Install dependencies:
```bash
pip install -r requirements.txt
```

2. Install Prisma:
```bash
pip install prisma
prisma generate
```

3. Set up environment variables:
```bash
cp .env.example .env
# Edit .env with your database URL
```

4. Run migrations:
```bash
prisma migrate dev
```

5. Start the server:
```bash
python main.py
# Or: uvicorn main:app --reload
```

## API Documentation

Once the server is running, visit:
- Swagger UI: http://localhost:8000/api/docs
- ReDoc: http://localhost:8000/api/redoc

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── database.py          # Prisma client setup
│   ├── models/              # Pydantic models
│   ├── routers/             # API route handlers
│   ├── schemas/             # Request/response schemas
│   └── services/            # Business logic
├── prisma/
│   └── schema.prisma        # Database schema
├── main.py                  # FastAPI application entry point
└── requirements.txt         # Python dependencies
```

