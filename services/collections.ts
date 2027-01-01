import { API_ROUTES } from "@/constants/api-routes"
import { API } from "@/lib/API"
import { CollectionBody, GetCollectionsQuery } from "@/schemas/collections"
import { CollectionProductBody, GetCollectionProductsQuery } from "@/schemas/collectionProducts"
import { PAGINATION } from "@/constants/pagination"
import { Collection } from "@/types/Collection"
import { CollectionProduct } from "@/types/CollectionProduct"
import { ResponseBody } from "@/types/ResponseBody"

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
    },
    createCollectionProduct: async (collectionId: number, data: CollectionProductBody) => {
        return API.post<{ product: CollectionProduct }>({
            endpoint: API_ROUTES.createCollectionProduct(collectionId),
            body: data,
            authorize: true
        })
    },
    getCollectionProducts: async (collectionId: number, options: GetCollectionProductsQuery) => {
        return API.get<{ products: CollectionProduct[] }>({
            endpoint: API_ROUTES.getCollectionProducts(collectionId, options)
        })
    },
    updateCollectionProductDescription: async (collectionId: number, productId: number, description: string) => {
        return API.put<{ description: string }>({
            endpoint: API_ROUTES.updateCollectionProductDescription(collectionId, productId),
            body: { description },
            authorize: true
        })
    },
    deleteCollectionProduct: async (collectionId: number, productId: number) => {
        return API.delete<{ product: CollectionProduct }>({
            endpoint: API_ROUTES.deleteCollectionProduct(collectionId, productId),
            authorize: true
        })
    },
    // Compares against the saved products each time, so a save that failed part way can be retried
    saveCollectionProducts: async (collectionId: number, products: CollectionProduct[]): Promise<ResponseBody<{ collection: Collection }>> => {
        const saved = await CollectionsService.getCollectionProducts(collectionId, { results: PAGINATION.results.max })
        if (!saved.success) return saved
        for (const { product } of saved.data.products) {
            if (products.some((selected) => selected.product.id === product.id)) continue
            const body = await CollectionsService.deleteCollectionProduct(collectionId, product.id)
            if (!body.success) return body
        }
        for (const { product, description } of products) {
            const existing = saved.data.products.find((current) => current.product.id === product.id)
            if (existing?.description === description) continue
            const body = existing ? await CollectionsService.updateCollectionProductDescription(collectionId, product.id, description)
                : await CollectionsService.createCollectionProduct(collectionId, { product_id: product.id, description })
            if (!body.success) return body
        }
        return CollectionsService.getCollectionById(collectionId)
    }
}