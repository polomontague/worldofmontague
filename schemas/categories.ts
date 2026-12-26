import z from "zod"
import { PAGINATION } from "@/constants/pagination"

export const CategorySchemas = {
    categories: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string("search must be a string").trim().min(1, "search must be 1 or more characters").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}