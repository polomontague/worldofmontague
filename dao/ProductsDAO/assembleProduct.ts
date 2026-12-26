import { Product } from "@/types/Product"
import { ProductResult } from "./productsBaseQuery"
import { assembleBrand } from "../BrandsDAO/assembleBrand"
import { Utilities } from "@/lib/Utilities"
import { assembleCategory } from "../CategoriesDAO/assembleCategory"

export const assembleProduct = ({ id, name, brand, category, description, image_url, url }: ProductResult): Product => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    brand: assembleBrand(brand!),
    category: assembleCategory(category!),
    description,
    image_url,
    url
})