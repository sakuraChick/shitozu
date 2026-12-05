from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException
from fastapi.responses import JSONResponse

from backend.database.mongodb import client, db
from backend.database.stock import find_all_stocks, find_stock_by_slug
from backend.models.product import Product


@asynccontextmanager
async def lifespan(_app: FastAPI):
    await client.admin.command("ping")
    _app.state.db = db
    yield
    await client.close()


app = FastAPI(lifespan=lifespan)


@app.get("/")
async def root():
    return {"message": "use /ping-db to test connection to MongoDB"}


@app.get("/ping-db")
async def ping_db():
    try:
        await client.admin.command("ping")
        return {"ok": True, "message": "MongoDB is reachable"}
    except Exception as e:
        return JSONResponse(status_code=500, content={"ok": False, "error": str(e)})


@app.get("/api")
async def get_main():
    return {"info": "hello backend"}

# Deprecated!
# @app.get("/api/add-all-products")
# async def add_all_products():
#     try:
#         ids = await add_all_stock(products)
#         return {"message": "success"}
#     except Exception as e:
#         return JSONResponse(status_code=500, content={"ok": False, "error": str(e)})


@app.get("/api/products", response_model=list[Product], response_model_by_alias=True)
async def get_products():
    products = await find_all_stocks()
    return products


@app.get("/api/products/{slug}", response_model=Product, response_model_by_alias=True)
async def get_product_by_slug(slug: str):
    try:
        product = await find_stock_by_slug(slug=slug)
        return product
    except Exception:
        raise HTTPException(status_code=404, detail="Product not found")


