import { Product } from "@/types/Product"
import { ProductResult } from "./productsBaseQuery"
import { assembleBrand } from "../BrandsDAO/assembleBrand"
import { Utilities } from "@/lib/Utilities"

export const assembleProduct = ({ id, name, brand, description, image_url, url }: ProductResult): Product => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    brand: assembleBrand(brand!),
    description,
    image_url,
    url
})