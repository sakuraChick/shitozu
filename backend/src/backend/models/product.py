from pydantic import BaseModel


class Product(BaseModel):
    slug: str
    name: str
    status: str
    status: str
    price: int
    stock: