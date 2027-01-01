import { db } from "@/prisma/db"
import type { ResultType } from "@prisma/orm-postgres/components/runtime"

export const usersBaseQuery = () => {
    return db.orm.public.User.select("id", "first_name", "last_name", "email", "role")
}

export type UserResult = ResultType<ReturnType<typeof usersBaseQuery>>