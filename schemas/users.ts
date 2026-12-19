import z from "zod"
import { Validation } from "@/lib/Validation"
import { PAGINATION } from "@/constants/pagination"

export const UserSchemas = {
    users: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1).optional()),
            email: z.preprocess(value => value || undefined, z.string().trim().refine(value => Validation.email(value), "email must be a valid email").optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, "results must be less than or equal to 1000").default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}