import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"
import { brandFields } from "../BrandsDAO/brandsBaseQuery"
import { categoryFields } from "../CategoriesDAO/categoriesBaseQuery"

export const productFields = db.orm.public.Products.fragment(product => {
    return product.select("id", "name", "description", "image_url", "url").include("brand", brand => {
        return brand.with(brandFields)
    }).include("category", category => {
        return category.with(categoryFields)
    })
})

export const productsBaseQuery = () => {
    return db.orm.public.Products.with(productFields)
}

export type ProductResult = ResultType<ReturnType<typeof productsBaseQuery>>