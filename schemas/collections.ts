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
            products: z.array(z.object({
                product_id: z.number("product_id must be a number").int("product_id must be an integer").min(1, "product_id must be 1 or greater"),
                description: z.string("description must be a string").trim().min(1, "description must be 1 or more characters").max(300, "description must be 300 or fewer characters")
            }, "products must contain objects"), "products must be an array").min(1, "products must contain 1 or more products").max(PAGINATION.results.max, "products must contain 1000 or fewer products").transform(value => [...new Map(value.map((product) => [product.product_id, product])).values()])
        }),
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}