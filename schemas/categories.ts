import z from "zod"
import { PAGINATION } from "@/constants/pagination"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"

export const CategorySchemas = {
    category: {
        params: z.object({
            category_id: z.coerce.number("category_id must be a number").min(1, "category_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters").max(COLUMN_LENGTHS.categories.name, `name must be ${COLUMN_LENGTHS.categories.name} or fewer characters`),
            parent_id: z.number("parent_id must be a number").min(1, "parent_id must be 1 or greater").optional()
        })
    },
    categories: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string("search must be a string").trim().min(1, "search must be 1 or more characters").optional()),
            leaves: z.preprocess(value => value  || undefined, z.stringbool("leaves must be true or false").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}

export type CategoryBody = z.infer<typeof CategorySchemas.category.body>
export type GetCategoriesQuery = Partial<z.infer<typeof CategorySchemas.categories.query>>