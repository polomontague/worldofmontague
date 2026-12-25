import z from "zod"
import { PAGINATION } from "@/constants/pagination"

export const CollectionSchemas = {
    collection: {
        params: z.object({
            collection_id: z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters"),
            description: z.string("description must be a string").trim().min(1, "description must be 1 or more characters")
        })
    },
    collections: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, "results must be less than or equal to 1000").default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    },
    collectionProduct: {
        params: z.object({
            collection_id: z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater"),
            product_id: z.coerce.number("product_id must be a number").min(1, "product_id must be 1 or greater")
        })
    },
    collectionProducts: {
        body: z.object({
            product_ids: z.array(z.number("product_ids must contain numbers").int("product_ids must contain integers").min(1, "product_ids must contain numbers 1 or greater"), "product_ids must be an array").min(1, "product_ids must contain 1 or more ids").max(PAGINATION.results.max, "product_ids must contain 1000 or fewer ids").transform(value => [...new Set(value)])
        }),
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}