import { BrandBody, GetBrandsOptions } from "@/schemas/brands"

export const API_ROUTES = {
    register: "/api/v1/register",
    login: "/api/v1/login",
    me: "/api/v1/me",
    createBrand: "/api/v1/brands",
    getBrands: ({search, results, page }: GetBrandsOptions) => `/api/v1/brands?search=${search ?? ""}&results=${results ?? ""}&page=${page ?? ""}`,
    getBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    updateBrand: (brandId: number) => `/api/v1/brands/${brandId}`,
    deleteBrand: (brandId: number) => `/api/v1/brands/${brandId}`
}