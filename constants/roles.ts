import type { Role } from "@/types/User"

export const ROLES = {
    user: "user",
    admin: "admin"
} as const satisfies { [R in Role]: R }