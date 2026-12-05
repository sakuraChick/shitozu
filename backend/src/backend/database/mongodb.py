import os

from dotenv import load_dotenv
from pymongo.asynchronous.mongo_client import AsyncMongoClient

load_dotenv()

client = AsyncMongoClient(os.getenv("MONGODB_URI"))
db = client["stocks"]
