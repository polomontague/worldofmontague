import { db } from "@/prisma/db"

export const ROLES = db.enums.public.Role.members