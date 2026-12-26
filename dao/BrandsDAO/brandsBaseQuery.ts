import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const brandFields = db.orm.public.Brands.fragment(brands => {
    return brands.select("id", "name", "url")
})

export const brandsBaseQuery = () => {
    return db.orm.public.Brands.with(brandFields)
}

export type BrandResult = ResultType<ReturnType<typeof brandsBaseQuery>>