from fastapi import APIRouter

router = APIRouter(
    prefix="/api/products",
    tags=["Products"],
)


@router.post("/analyze")
def analyze_product(product: dict):
    product_name = product.get("product_name", "")
    brand = product.get("brand", "")
    category = product.get("category", "")
    description = product.get("description", "")
    specifications = product.get("specifications", "")

    return {
        "message": "Product analyzed successfully!",
        "product": {
            "name": product_name,
            "brand": brand,
            "category": category,
        },
        "intelligence": {
            "generated_description": (
                f"{product_name} is an industrial product designed for "
                f"{category.lower() if category else 'industrial applications'}. "
                f"{description}"
            ),
            "key_specifications": specifications,
            "missing_information": [
                "Operating pressure",
                "RPM",
                "Warranty information",
            ],
            "data_quality": 78,
            "confidence": 91,
        },
    }