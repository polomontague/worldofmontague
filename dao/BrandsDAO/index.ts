import { Brand } from "@/types/Brand"
import { brandsBaseQuery } from "./brandsBaseQuery"
import { assembleBrand } from "./assembleBrand"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"

type BrandData = Omit<Brand, "id" | "slug">

type GetBrandsOptions = {
    search?: string,
    url?: string,
    limit?: number,
    offset?: number
}

export const BrandsDAO = {
    createBrand: async (data: BrandData): Promise<Brand> => {
        const result = await brandsBaseQuery().create(data)
        return assembleBrand(result)
    },
    getBrandById: async (brandId: number): Promise<Brand | undefined> => {
        const result = await brandsBaseQuery().where({
            id: brandId
        }).first()
        return result ? assembleBrand(result) : undefined
    },
    getBrands: async ({ search, url, limit, offset }: GetBrandsOptions): Promise<Brand[]> => {
        let query = brandsBaseQuery()
        if (search) query = query.using.brands_search(websearchToTsquery(search))
        if (url) query = query.where({ url })
        if (limit) query = query.limit(limit)
        if (offset) query = query.offset(offset)
        const results = await query.all()
        return results.map(assembleBrand)
    },
    updateBrand: async (brandId: number, data: BrandData): Promise<Brand | undefined> => {
        const result = await brandsBaseQuery().where({
            id: brandId
        }).updateFirst(data)
        return result ? assembleBrand(result) : undefined
    },
    deleteBrand: async (brandId: number): Promise<Brand | undefined> => {
        const result = await brandsBaseQuery().where({
            id: brandId
        }).deleteFirst()
        return result ? assembleBrand(result) : undefined
    }
}