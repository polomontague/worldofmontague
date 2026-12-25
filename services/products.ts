import { API } from "@/lib/API"
import { GetProductsOptions, ProductBody } from "@/schemas/products"
import { Product } from "@/types/Product"
import { API_ROUTES } from "@/constants/api-routes"

export const ProductsService = {
    createProduct: async (data: ProductBody) => {
        return API.post<{ product: Product }>({
            endpoint: API_ROUTES.createProduct,
            body: data,
            authorize: true
        })
    },
    getProductById: async (productId: number) => {
        return API.get<{ product: Product }>({
            endpoint: API_ROUTES.getProduct(productId)
        })
    },
    getProducts: async (options: GetProductsOptions) => {
        return API.get<{ products: Product[] }>({
            endpoint: API_ROUTES.getProducts(options)
        })
    },
    updateProduct: async (productId: number, data: ProductBody) => {
        return API.put<{ product: Product }>({
            endpoint: API_ROUTES.updateProduct(productId),
            body: data,
            authorize: true
        })
    },
    deleteProduct: async (productId: number) => {
        return API.delete<{ product: Product }>({
            endpoint: API_ROUTES.deleteProduct(productId),
            authorize: true
        })
    }
}