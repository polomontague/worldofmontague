import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const brandsBaseQuery = () => {
    return db.orm.public.Brands.select("id", "name", "url")
}

export type BrandResult = ResultType<ReturnType<typeof brandsBaseQuery>>