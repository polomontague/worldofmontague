import z from "zod"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"
import { PAGINATION } from "@/constants/pagination"

export const CollectionProductSchemas = {
    params: z.object({
        collection_id: z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater"),
        product_id: z.coerce.number("product_id must be a number").min(1, "product_id must be 1 or greater")
    }),
    query: z.object({
        search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
        results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
        page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
    }),
    body: z.object({
        product_id: z.number("product_id must be a number").min(1, "product_id must be 1 or greater"),
        description: z.string("description must be a string").trim().min(1, "description must be 1 or more characters").max(COLUMN_LENGTHS.collections_products.description, `description must be ${COLUMN_LENGTHS.collections_products.description} or fewer characters`)
    }),
    description: {
        body: z.object({
            description: z.string("description must be a string").trim().min(1, "description must be 1 or more characters").max(COLUMN_LENGTHS.collections_products.description, `description must be ${COLUMN_LENGTHS.collections_products.description} or fewer characters`)
        })
    }
}

export type CollectionProductBody = z.infer<typeof CollectionProductSchemas.body>
export type GetCollectionProductsQuery = Partial<z.infer<typeof CollectionProductSchemas.query>>