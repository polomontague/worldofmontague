import { API_ROUTES } from "@/constants/api-routes"
import { API } from "@/lib/API"
import { CollectionBody, GetCollectionsQuery } from "@/schemas/collections"
import { Collection } from "@/types/Collection"

export const CollectionsService = {
    createCollection: async (data: CollectionBody) => {
        return API.post<{ collection: Collection }>({
            endpoint: API_ROUTES.createCollection,
            body: data,
            authorize: true
        })
    },
    getCollectionById: async (collectionId: number) => {
        return API.get<{ collection: Collection }>({
            endpoint: API_ROUTES.getCollection(collectionId)
        })
    },
    getCollections: async (options: GetCollectionsQuery) => {
        return API.get<{ collections: Collection[] }>({
            endpoint: API_ROUTES.getCollections(options)
        })
    },
    updateCollection: async (collectionId: number, data: CollectionBody) => {
        return API.put<{ collection: Collection }>({
            endpoint: API_ROUTES.updateCollection(collectionId),
            body: data,
            authorize: true
        })
    },
    deleteCollection: async (collectionId: number) => {
        return API.delete<{ collection: Collection }>({
            endpoint: API_ROUTES.deleteCollection(collectionId),
            authorize: true
        })
    }
}