from ninja import NinjaAPI

from .models import Category, Tag, Product
from .schemas import CategorySchema, TagSchema, ProductSchema

api = NinjaAPI()


@api.get("/products/", response=list[ProductSchema])
def list_products(request):
    return (
        Product.objects.select_related("category")
        .prefetch_related("tags")
        .order_by("name")
    )


@api.get("/categories/", response=list[CategorySchema])
def list_categories(request):
    return Category.objects.order_by("name")


@api.get("/tags/", response=list[TagSchema])
def list_tags(request):
    return Tag.objects.order_by("name")
