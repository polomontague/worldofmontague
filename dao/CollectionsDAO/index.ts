import { collectionsBaseQuery } from "./collectionsBaseQuery"
import { assembleCollection } from "./assembleCollection"
import { Collection } from "@/types/Collection"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"
import { db } from "@/prisma/db"

type CollectionData = Omit<Collection, "id" | "slug" | "image_url">

type CollectionProductData = {
    productId: number,
    description: string
}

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
    updateCollection: async (collectionId: number, { name }: CollectionData): Promise<Collection | undefined> => {
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).updateFirst({ name })
        return result ? assembleCollection(result) : undefined
    },
    addProducts: async (collectionId: number, products: CollectionProductData[]): Promise<Collection | undefined> => {
        await db.orm.public.CollectionsProducts.createAndCount(products.map(({ productId, description }) => ({
            collection_id: collectionId,
            product_id: productId,
            description
        })))
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).first()
        return result ? assembleCollection(result) : undefined
    },
    removeProducts: async (collectionId: number, productIds: number[]): Promise<Collection | undefined> => {
        const result = await collectionsBaseQuery().where({
            id: collectionId
        }).updateFirst({
            products: (products) => products.disconnect(productIds.map((id) => ({ id })))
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