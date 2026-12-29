import { GetBrandsQuery } from "@/schemas/brands"
import { GetProductsQuery } from "@/schemas/products"
import { GetCollectionsQuery } from "@/schemas/collections"
import { GetCategoriesQuery } from "@/schemas/categories"

export const API_ROUTES = {
    register: "/api/v1/register",
    login: "/api/v1/login",
    me: "/api/v1/me",
    createBrand: "/api/v1/brands",
    getBrands: ({ search, results, page }: GetBrandsQuery) => `/api/v1/brands?search=${search ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    getBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    updateBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    deleteBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    createProduct: "/api/v1/products",
    getProduct: (productId: number) => `/api/v1/products/${productId}`,
    getProducts: ({ search, brand_id, category_id, results, page }: GetProductsQuery) => `/api/v1/products?search=${search ?? ""}&brand_id=${brand_id ?? ""}&category_id=${category_id ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    updateProduct: (productId: number) => `/api/v1/products/${productId}`,
    deleteProduct: (productId: number) => `/api/v1/products/${productId}`,
    createCollection: "/api/v1/collections",
    getCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    getCollections: ({ search, results, page }: GetCollectionsQuery) => `/api/v1/collections?search=${search ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    updateCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    deleteCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    getCategories: ({ search, results, page }: GetCategoriesQuery) => `/api/v1/categories?search=${search ?? ""}&results=${results ?? ""}&page=${page ?? ""}`
}