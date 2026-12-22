import { BrandResult } from "./brandsBaseQuery"
import { Brand } from "@/types/Brand"
import { Utilities } from "@/lib/Utilities"

export const assembleBrand = ({ id, name, url }: BrandResult): Brand => {
    return {
        id,
        slug: Utilities.createSlug(name, id),
        name,
        url
    }
}