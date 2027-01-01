import { GetBrandsQuery } from "@/schemas/brands"
import { GetProductsQuery } from "@/schemas/products"
import { GetCollectionsQuery } from "@/schemas/collections"
import { GetCategoriesQuery } from "@/schemas/categories"
import { GetCollectionProductsQuery } from "@/schemas/collectionProducts"

export const API_ROUTES = {
    register: "/api/v1/register",
    login: "/api/v1/login",
    me: "/api/v1/me",
    updateUserName: (userId: number) => `/api/v1/users/${userId}/name`,
    updateUserEmail: (userId: number) => `/api/v1/users/${userId}/email`,
    updateUserPassword: (userId: number) => `/api/v1/users/${userId}/password`,
    createBrand: "/api/v1/brands",
    getBrands: (options: GetBrandsQuery) => `/api/v1/brands${query(options)}`,
    getBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    updateBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    deleteBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    createProduct: "/api/v1/products",
    getProduct: (productId: number) => `/api/v1/products/${productId}`,
    getProducts: (options: GetProductsQuery) => `/api/v1/products${query(options)}`,
    updateProduct: (productId: number) => `/api/v1/products/${productId}`,
    deleteProduct: (productId: number) => `/api/v1/products/${productId}`,
    createCollection: "/api/v1/collections",
    getCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    getCollections: (options: GetCollectionsQuery) => `/api/v1/collections${query(options)}`,
    updateCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    deleteCollection: (collectionId: number) => `/api/v1/collections/${collectionId}`,
    createCollectionProduct: (collectionId: number) => `/api/v1/collections/${collectionId}/products`,
    getCollectionProducts: (collectionId: number, options: GetCollectionProductsQuery) => `/api/v1/collections/${collectionId}/products${query(options)}`,
    updateCollectionProductDescription: (collectionId: number, productId: number) => `/api/v1/collections/${collectionId}/products/${productId}/description`,
    deleteCollectionProduct: (collectionId: number, productId: number) => `/api/v1/collections/${collectionId}/products/${productId}`,
    createCategory: "/api/v1/categories",
    updateCategory: (categoryId: number) => `/api/v1/categories/${categoryId}`,
    getCategories: (options: GetCategoriesQuery) => `/api/v1/categories${query(options)}`
}

const query = (options: Partial<Record<string, (string | number | boolean)>>): string => {
    const params = Object.entries(options).flatMap(([key, value]) => value === undefined ? [] : `${key}=${encodeURIComponent(value)}`)
    return params.length ? `?${params.join("&")}` : ""
}