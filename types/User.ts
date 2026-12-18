import { db } from "@/prisma/db"

export type User = {
    id: number,
    name: {
        first: string,
        last: string
    },
    role: Role
}

export type Role = "user" | "admin"