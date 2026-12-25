import { BrandBody, GetBrandsOptions } from "@/schemas/brands"
import { GetProductsOptions } from "@/schemas/products"

export const API_ROUTES = {
    register: "/api/v1/register",
    login: "/api/v1/login",
    me: "/api/v1/me",
    createBrand: "/api/v1/brands",
    getBrands: ({ search, results, page }: GetBrandsOptions) => `/api/v1/brands?search=${search ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    getBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    updateBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    deleteBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    createProduct: "/api/v1/products",
    getProduct: (productId: number) => `/api/v1/products/${productId}`,
    getProducts: ({ search, brand_id, collection_id, results, page }: GetProductsOptions) => `/api/v1/products?search=${search ?? ""}&brand_id=${brand_id ?? ""}&collection_id=${collection_id ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    updateProduct: (productId: number) => `/api/v1/products/${productId}`,
    deleteProduct: (productId: number) => `/api/v1/products/${productId}`
}