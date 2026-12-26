import { Validation } from "@/lib/Validation"
import z from "zod"
import { PAGINATION } from "@/constants/pagination"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"

export const ProductSchemas = {
    product: {
        params: z.object({
            product_id: z.coerce.number("product_id must be a number").min(1, "product_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters").max(COLUMN_LENGTHS.products.name, `name must be ${COLUMN_LENGTHS.products.name} or fewer characters`),
            brand_id: z.number("brand_id must be a number").min(1, "brand_id must be 1 or greater"),
            category_id: z.number("category_id must be a number").min(1, "category_must be 1 or greater"),
            description: z.string("description must be a string").trim().min(1, "description must be 1 or more characters").max(COLUMN_LENGTHS.products.description, `description must be ${COLUMN_LENGTHS.products.description} or fewer characters`),
            image_url: z.string("image_url must be a string").trim().max(COLUMN_LENGTHS.products.image_url, `image_url must be ${COLUMN_LENGTHS.products.image_url} or fewer characters`).refine(value => Validation.url(value), "image_url must be a valid url"),
            url: z.string("url must be a string").trim().max(COLUMN_LENGTHS.products.url, `url must be ${COLUMN_LENGTHS.products.url} or fewer characters`).refine(value => Validation.url(value), "url must be a valid url")
        })
    },
    products: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1, "search must be 1 or more characters").optional()),
            brand_id: z.preprocess(value => value || undefined, z.coerce.number("brand_id must be a number").min(1, "brand_id must be 1 or greater").optional()),
            category_id: z.preprocess(value => value || undefined, z.coerce.number("category_id must be a number").min(1, "category_id must be 1 or greater").optional()),
            collection_id: z.preprocess(value => value || undefined, z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}

export type ProductBody = z.infer<typeof ProductSchemas.product.body>
export type GetProductsQuery = Partial<z.infer<typeof ProductSchemas.products.query>>