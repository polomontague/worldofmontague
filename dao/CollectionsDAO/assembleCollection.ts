import { Collection } from "@/types/Collection"
import { CollectionResult } from "./collectionsBaseQuery"
import { Utilities } from "@/lib/Utilities"

export const assembleCollection = ({ id, name, description }: CollectionResult): Collection => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    description
})