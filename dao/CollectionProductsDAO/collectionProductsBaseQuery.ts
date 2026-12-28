import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"
import { productFields } from "../ProductsDAO/productsBaseQuery"

export const collectionProductFields = db.orm.public.CollectionsProducts.fragment(collectionProduct => {
    return collectionProduct.select("description").include("product", product => {
        return product.with(productFields)
    })
})

export const collectionProductsBaseQuery = () => {
    return db.orm.public.CollectionsProducts.with(collectionProductFields)
}

export type CollectionProductResult = ResultType<ReturnType<typeof collectionProductsBaseQuery>>