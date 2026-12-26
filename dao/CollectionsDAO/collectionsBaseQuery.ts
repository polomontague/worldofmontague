import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const collectionsBaseQuery = () => {
    return db.orm.public.Collections.select("id", "name", "description").include("products", products => {
        return products.select("image_url").orderBy((product) => product.id.asc()).limit(1)
    })
}

export type CollectionResult = ResultType<ReturnType<typeof collectionsBaseQuery>>