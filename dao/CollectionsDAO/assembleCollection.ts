import { Collection } from "@/types/Collection"
import { CollectionResult } from "./collectionsBaseQuery"
import { Utilities } from "@/lib/Utilities"

export const assembleCollection = ({ id, name, description, products }: CollectionResult): Collection => ({
    id,
    slug: Utilities.createSlug(name, id),
    name,
    description,
    image_url: products.length ? products[0].image_url : undefined
})