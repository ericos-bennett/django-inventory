from ninja import Schema, Field
from pydantic.json_schema import SkipJsonSchema


class CategorySchema(Schema):
    id: int
    name: str


class TagSchema(Schema):
    id: int
    name: str


class ProductSchema(Schema):
    id: int
    name: str
    description: str
    category: CategorySchema
    tags: list[TagSchema]


class ProductFilter(Schema):
    search: str | SkipJsonSchema[None] = Field(
        None, description="Text to find in product descriptions."
    )
    category: int | SkipJsonSchema[None] = Field(None, description="Category ID.")
    tags: list[int] | SkipJsonSchema[None] = Field(
        None, description="Tag IDs. Products must have all of them."
    )
