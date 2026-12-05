from backend.database.mongodb import db
from backend.models.product import Product


stock = db["products"]


async def add_all_stock(stocks: dict[str, Product]):
    products = [product.model_dump() for product in stocks.values()]
    result = await stock.insert_many(products)
    return result.inserted_ids


async def find_all_stocks():
    return [product async for product in stock.find()]


async def find_stock_by_slug(slug: str):
    product = await stock.find_one({
        "slug": slug
    })
    return product