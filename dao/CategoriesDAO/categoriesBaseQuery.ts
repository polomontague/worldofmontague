import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const categoriesBaseQuery = () => {
    return db.orm.public.Categories.select("id", "name", "parent_id")
}

export type CategoryResult = ResultType<ReturnType<typeof categoriesBaseQuery>>