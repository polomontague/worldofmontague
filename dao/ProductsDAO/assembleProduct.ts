import { Product } from "@/types/Product"
import { ProductResult } from "./productsBaseQuery"
import { assembleBrand } from "../BrandsDAO/assembleBrand"
import { Utilities } from "@/lib/Utilities"

export const assembleProduct = ({ id, name, description, brand, images, url }: ProductResult): Product => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    description,
    brand: assembleBrand(brand!),
    images,
    url
})