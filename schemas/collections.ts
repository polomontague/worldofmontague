import z from "zod"

export const CollectionSchemas = {
    collection: {
        params: z.object({
            collection_id: z.coerce.number("collection_id must be a number").min(1, "collection_id must be 1 or greater")
        }),
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters")
        })
    }
}