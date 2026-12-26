import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const categoryFields = db.orm.public.Categories.fragment(categories => {
    return categories.select("id", "name", "parent_id")
})

export const categoriesBaseQuery = () => {
    return db.orm.public.Categories.with(categoryFields)
}

export type CategoryResult = ResultType<ReturnType<typeof categoriesBaseQuery>>