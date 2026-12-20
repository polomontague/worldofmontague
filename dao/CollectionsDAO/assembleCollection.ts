import { Collection } from "@/types/Collection"
import { CollectionResult } from "./collectionsBaseQuery"

export const assembleCollection = ({ id, name }: CollectionResult): Collection => ({
    id,
    name
})