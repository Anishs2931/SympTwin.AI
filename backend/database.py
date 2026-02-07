"""
Database configuration — MongoDB connection via Motor (async driver).

Requires MONGO_URI env var or defaults to localhost.
"""

import os
from motor.motor_asyncio import AsyncIOMotorClient

MONGO_URI = os.getenv("MONGO_URI", "mongodb://localhost:27017")
DB_NAME = os.getenv("MONGO_DB", "symptwin")

client: AsyncIOMotorClient = None
db = None


async def connect_db():
    """Open the MongoDB connection and set the `db` module-level variable."""
    global client, db
    client = AsyncIOMotorClient(MONGO_URI)
    db = client[DB_NAME]
    # Ensure unique index on email
    await db.users.create_index("email", unique=True)
    print(f"✅ Connected to MongoDB — {MONGO_URI}/{DB_NAME}")


async def close_db():
    """Close the MongoDB connection."""
    global client
    if client:
        client.close()
        print("🛑 MongoDB connection closed")


def get_db():
    """Return the current database handle."""
    return db
