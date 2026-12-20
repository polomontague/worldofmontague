import z from "zod"

export const CollectionSchemas = {
    collection: {
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters")
        })
    }
}