import { CollectionProduct } from "@/types/CollectionProduct"
import { collectionProductsBaseQuery } from "./collectionProductsBaseQuery"
import { assembleCollectionProduct } from "./assembleCollectionProduct"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"

type CollectionProductData = Omit<CollectionProduct, "product"> & {
    collection_id: number,
    product_id: number
}

type GetCollectionProductsOptions = {
    search?: string,
    collection_id?: number,
    product_id?: number,
    limit?: number,
    offset?: number
}

export const CollectionProductsDAO = {
    createCollectionProduct: async ({ collection_id, product_id, description }: CollectionProductData): Promise<CollectionProduct> => {
        const result = await collectionProductsBaseQuery().create({
            collection_id,
            product_id,
            description
        })
        return assembleCollectionProduct(result)
    },
    getCollectionProducts: async ({ search, collection_id, product_id, limit, offset }: GetCollectionProductsOptions): Promise<CollectionProduct[]> => {
        let query = collectionProductsBaseQuery()
        if (search) query = query.using.collections_products_search(websearchToTsquery(search))
        if (collection_id) query = query.where({ collection_id })
        if (product_id) query = query.where({ product_id })
        if (limit) query = query.limit(limit)
        if (offset) query = query.offset(offset)
        const results = await query.all()
        return results.map(assembleCollectionProduct)
    }
}