import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"
import { brandFields } from "../BrandsDAO/brandsBaseQuery"

export const productsBaseQuery = (orm: typeof db.orm = db.orm) => {
    return orm.public.Products.select("id", "name", "description", "url").include("brand", brand => {
        return brand.with(brandFields)
    }).include("images", images => {
        return images.select("width", "height", "url")
    })
}

export type ProductResult = ResultType<ReturnType<typeof productsBaseQuery>>