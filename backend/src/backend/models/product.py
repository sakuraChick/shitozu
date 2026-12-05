from typing import Annotated

from pydantic import BaseModel, Field


class Product(BaseModel):
    slug: str
    name: str
    status: str
    price: int
    stock: int
    image: Annotated[str, Field(description="the relative path of the image in ./frontend/")]
    image_alt: str = Field(alias="imageAlt")
    description: str
    details: list[tuple[str, str]]

    model_config = {"populate_by_name": True}
