import { Validation } from "@/lib/Validation"
import z from "zod"
import { PAGINATION } from "@/constants/pagination"

export const ProductSchemas = {
    product: {
        params: z.object({
            product_id: z.coerce.number("product_id must be a number").min(1, "product_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters"),
            description: z.string("description must be a string").trim().min(1, "description must be a string"),
            brand_id: z.number("brand_id must be a number").min(1, "brand_id must be 1 or greater"),
            images: z.array(z.object({
                width: z.number("width must be a number").min(1, "width must be 1 or greater"),
                height: z.number("height must be a number").min(1, "height must be 1 or greater"),
                url: z.string("url must be a string").trim().refine(value => Validation.url(value), "url must be a valid url")
            }, "elements of images must be an object"), "images must be an array").min(1, "images must have 1 or more elements"),
            url: z.string("url must be a string").trim().refine(value => Validation.url(value), "url must be a valid url")
        })
    },
    products: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            brand_id: z.preprocess(value => value || undefined, z.coerce.number("brand_id must be a number").min(1, "brand_id must be 1 or greater").optional()),
            collection_id: z.preprocess(value => value || undefined, z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}