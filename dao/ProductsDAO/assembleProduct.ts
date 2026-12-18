import { Product } from "@/types/Product"
import { ProductResult } from "./productsBaseQuery"
import { assembleBrand } from "../BrandsDAO/assembleBrand"

export const assembleProduct = (result: ProductResult): Product => ({
    id: result.id,
    name: result.name,
    brand: assembleBrand(result.brand!),
    images: result.images,
    url: result.url
})