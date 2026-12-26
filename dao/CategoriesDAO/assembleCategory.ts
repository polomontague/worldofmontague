import { Category } from "@/types/Category"
import { CategoryResult } from "./categoriesBaseQuery"
import { Utilities } from "@/lib/Utilities"

export const assembleCategory = ({ id, name, parent_id }: CategoryResult): Category => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    parent_id: parent_id || undefined
})