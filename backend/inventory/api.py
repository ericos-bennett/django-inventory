from ninja import NinjaAPI, Query

from .models import Category, Tag, Product
from .schemas import CategorySchema, TagSchema, ProductSchema, ProductFilter

api = NinjaAPI(title="Restaurant Inventory API")


@api.get("/products/", response=list[ProductSchema], tags=["Products"])
def list_products(request, filters: Query[ProductFilter]):
    products = (
        Product.objects.select_related("category")
        .prefetch_related("tags")
        .order_by("name")
    )

    if filters.search:
        products = products.filter(description__icontains=filters.search)

    if filters.category is not None:
        products = products.filter(category_id=filters.category)

    for tag_id in filters.tags or []:
        products = products.filter(tags__id=tag_id)

    return products


@api.get("/categories/", response=list[CategorySchema], tags=["Categories"])
def list_categories(request):
    return Category.objects.order_by("name")


@api.get("/tags/", response=list[TagSchema], tags=["Tags"])
def list_tags(request):
    return Tag.objects.order_by("name")
