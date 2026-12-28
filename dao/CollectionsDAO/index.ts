import { collectionsBaseQuery } from "./collectionsBaseQuery"
import { assembleCollection } from "./assembleCollection"
import { Collection } from "@/types/Collection"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"

type CollectionData = Omit<Collection, "id" | "slug" | "image_url">

type GetCollectionsOptions = {
    search?: string,
    name?: string,
    limit?: number,
    offset?: number
}

export const CollectionsDAO = {
    createCollection: async ({ name, description }: CollectionData): Promise<Collection> => {
        const result = await collectionsBaseQuery().create({
            name,
            description
        })
        return assembleCollection(result)
    },
    getCollectionById: async (collectionId: number): Promise<Collection | undefined> => {
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).first()
        return result ? assembleCollection(result) : undefined
    },
    getCollections: async ({ search, name, limit, offset }: GetCollectionsOptions): Promise<Collection[]> => {
        let query = collectionsBaseQuery()
        if (search) query = query.using.collections_search(websearchToTsquery(search))
        if (name) query = query.where({ name })
        if (limit) query = query.limit(limit)
        if (offset) query = query.offset(offset)
        const results = await query.all()
        return results.map(assembleCollection)
    },
    updateCollection: async (collectionId: number, { name, description }: CollectionData): Promise<Collection | undefined> => {
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).updateFirst({
            name,
            description
        })
        return result ? assembleCollection(result) : undefined
    },
    deleteCollection: async (collectionId: number): Promise<Collection | undefined> => {
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).deleteFirst()
        return result ? assembleCollection(result) : undefined
    }
}