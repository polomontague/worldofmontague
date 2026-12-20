import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const collectionsBaseQuery = () => {
    return db.orm.public.Collections.select("id", "name")
}

export type CollectionResult = ResultType<ReturnType<typeof collectionsBaseQuery>>