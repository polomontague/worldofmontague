import { assembleProduct } from "./assembleProduct"
import { productsBaseQuery } from "./productsBaseQuery"
import { Product } from "@/types/Product"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"
import { or } from "@prisma/orm-postgres/orm-client"

type ProductData = Omit<Product, "id" | "brand"> & {
    brand_id: number
}

type GetProductsOptions = {
    search?: string,
    brand_id?: number,
    limit?: number,
    offset?: number
}

export const ProductsDAO = {
    createProduct: async ({ name, brand_id, images, url }: ProductData): Promise<Product> => {
        const result = await productsBaseQuery().create({
            name,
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
    getProducts: async ({ search, brand_id, limit = 100, offset = 0 }: GetProductsOptions): Promise<Product[]> => {
        const query = websearchToTsquery(search ?? "")
        const results = await productsBaseQuery().where({
            brand_id
        }).where((product, { fns, indexes }) => or(
            fns.fullTextMatches(indexes.products_search, query),
            product.brand.some((_brand, { fns, indexes }) => fns.fullTextMatches(indexes.brands_search, query))
        )).orderBy((_product, { fns, indexes }) => fns.fullTextRank(indexes.products_search, query).desc()).limit(limit).offset(offset).all()
        return results.map(assembleProduct)
    },
    updateProduct: async (productId: number, { name, brand_id, images, url }: ProductData): Promise<Product | undefined> => {
        const result = await productsBaseQuery().where({
            id: productId
        }).update({
            name,
            brand_id,
            images: (productImages) => productImages.create(images),
            url
        })
        return result ? assembleProduct(result) : undefined
    },
    deleteProduct: async (productId: number): Promise<Product | undefined> => {
        const result = await productsBaseQuery().where({
            id: productId
        }).delete()
        return result ? assembleProduct(result) : undefined
    }
}