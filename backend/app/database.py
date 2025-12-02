from prisma import Prisma
import os
from dotenv import load_dotenv

load_dotenv()

# Prisma client instance
prisma = Prisma()

async def connect_db():
    """Connect to the database"""
    await prisma.connect()

async def disconnect_db():
    """Disconnect from the database"""
    await prisma.disconnect()

