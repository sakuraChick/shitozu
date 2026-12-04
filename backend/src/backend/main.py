from fastapi import FastAPI

app = FastAPI()

@app.get("/")
async def get_main():
    return {"info": "hello backend"}

@app.get("/api/products")
async def get_product():
    