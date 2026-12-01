from ninja import Schema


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
    search: str = ""
    category: int | None = None
    tags: list[int] | None = None
