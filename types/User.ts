import type { Models } from "@/prisma/contract.d"

export type User = {
    id: number,
    slug: string,
    name: {
        first: string,
        last: string
    },
    email: string,
    role: Role
}

export type Role = Models.public_User["role"]