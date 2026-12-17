import { BrandResult } from "./brandsBaseQuery"
import { Brand } from "@/types/Brand"

export const assembleBrand = (result: BrandResult): Brand => {
    return {
        id: result.id,
        name: result.name,
        url: result.url
    }
}