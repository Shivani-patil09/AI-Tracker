from pymongo import MongoClient
from app.config import settings

client = None
db = None


def connect_to_mongo():
    global client, db

    client = MongoClient(settings.mongodb_uri)
    client.admin.command("ping")

    db = client[settings.database_name]

    print("✅ MongoDB Connected")


def get_db():
    return db