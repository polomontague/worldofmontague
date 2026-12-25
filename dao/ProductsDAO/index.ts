import { assembleProduct } from "./assembleProduct"
import { productsBaseQuery } from "./productsBaseQuery"
import { Product } from "@/types/Product"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"
import { or } from "@prisma/orm-postgres/orm-client"
import { db } from "@/prisma/db"

type ProductData = Omit<Product, "id" | "slug" | "brand"> & {
    brand_id: number
}

type GetProductsOptions = {
    search?: string,
    brand_id?: number,
    collection_id?: number,
    product_ids?: number[],
    url?: string,
    limit?: number,
    offset?: number
}

export const ProductsDAO = {
    createProduct: async ({ name, description, brand_id, images, url }: ProductData): Promise<Product> => {
        const result = await productsBaseQuery().create({
            name,
            description,
            brand_id,
            images: (productImages) => productImages.create(images),
            url
        })
        return assembleProduct(result)
    },
    getProductById: async (productId: number): Promise<Product | undefined> => {
        const result = await productsBaseQuery().where({
            id: productId
        }).first()
        return result ? assembleProduct(result) : undefined
    },
    getProducts: async ({ search, brand_id, collection_id, product_ids, url, limit, offset }: GetProductsOptions): Promise<Product[]> => {
        let products = productsBaseQuery()
        if (brand_id) products = products.where({ brand_id })
        if (collection_id) products = products.where((product) => product.collections.some((collection) => collection.id.eq(collection_id)))
        if (product_ids) products = products.where((product) => product.id.in(product_ids))
        if (url) products = products.where({ url })
        if (search) {
            const query = websearchToTsquery(search)
            products = products.where((product, { fns, indexes }) => or(
                fns.fullTextMatches(indexes.products_search, query),
                product.brand.some((_brand, { fns, indexes }) => fns.fullTextMatches(indexes.brands_search, query))
            )).orderBy((_product, { fns, indexes }) => fns.fullTextRank(indexes.products_search, query).desc())
        }
        if (limit) products = products.limit(limit)
        if (offset) products = products.offset(offset)
        const results = await products.all()
        return results.map(assembleProduct)
    },
    updateProduct: async (productId: number, { name, description, brand_id, images, url }: ProductData): Promise<Product | undefined> => {
        const result = await db.transaction(async (tx) => {
            await tx.orm.public.ProductImages.where({
                product_id: productId
            }).deleteAndCount()
            return productsBaseQuery(tx.orm).where({
                id: productId
            }).updateFirst({
                name,
                description,
                brand_id,
                images: (productImages) => productImages.create(images),
                url
            })
        })
        return result ? assembleProduct(result) : undefined
    },
    deleteProduct: async (productId: number): Promise<Product | undefined> => {
        const result = await productsBaseQuery().where({
            id: productId
        }).deleteFirst()
        return result ? assembleProduct(result) : undefined
    }
}