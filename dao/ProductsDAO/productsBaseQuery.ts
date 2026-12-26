import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"
import { brandFields } from "../BrandsDAO/brandsBaseQuery"
import { categoryFields } from "../CategoriesDAO/categoriesBaseQuery"

export const productsBaseQuery = () => {
    return db.orm.public.Products.select("id", "name", "description", "image_url", "url").include("brand", brand => {
        return brand.with(brandFields)
    }).include("category", category => {
        return category.with(categoryFields)
    })
}

export type ProductResult = ResultType<ReturnType<typeof productsBaseQuery>>