import { API } from "@/lib/API"
import { Brand } from "@/types/Brand"
import { API_ROUTES } from "@/constants/api-routes"
import { BrandBody, GetBrandsOptions } from "@/schemas/brands"

export const BrandsService = {
    createBrand: async (data: BrandBody) => {
        return API.post<{ brand: Brand }>({
            endpoint: API_ROUTES.createBrand,
            body: data,
            authorize: true
        })
    },
    getBrandById: async (brandId: number) => {
        return API.get<{ brand: Brand }>({
            endpoint: API_ROUTES.getBrand(brandId)
        })
    },
    getBrands: async (options: GetBrandsOptions) => {
        return API.get<{ brands: Brand[] }>({
            endpoint: API_ROUTES.getBrands(options)
        })
    },
    updateBrand: async (brandId: number, data: BrandBody) => {
        return API.put<{ brand: Brand }>({
            endpoint: API_ROUTES.updateBrand(brandId),
            body: data,
            authorize: true
        })
    },
    deleteBrand: async (brandId: number) => {
        return API.delete<{ brand: Brand }>({
            endpoint: API_ROUTES.deleteBrand(brandId),
            authorize: true
        })
    }
}