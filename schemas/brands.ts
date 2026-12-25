import z from "zod"
import { PAGINATION } from "@/constants/pagination"
import { Validation } from "@/lib/Validation"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"

export const BrandSchemas = {
    brand: {
        params: z.object({
            brand_id: z.coerce.number("brand_id must be a number").min(1, "brand_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters").max(COLUMN_LENGTHS.brands.name, `name must be ${COLUMN_LENGTHS.brands.name} or fewer characters`),
            url: z.string("url must be a string").trim().max(COLUMN_LENGTHS.brands.url, `url must be ${COLUMN_LENGTHS.brands.url} or fewer characters`).refine(value => Validation.url(value), "url must be a valid url")
        })
    },
    brands: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}


export type BrandBody = z.infer<typeof BrandSchemas.brand.body>
export type GetBrandsOptions = Partial<z.infer<typeof BrandSchemas.brands.query>>