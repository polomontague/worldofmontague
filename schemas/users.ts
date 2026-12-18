import z from "zod"
import { Validation } from "@/lib/Validation"
import { DEFAULT_RESULTS, MAX_RESULTS } from "@/constants/pagination"

export const usersQuerySchema = z.object({
    search: z.preprocess(value => value === "" ? undefined : value, z.string().trim().min(1).optional()),
    email: z.preprocess(value => value === "" ? undefined : value, z.string().trim().refine(value => Validation.email(value), "email must be a valid email").optional()),
    results: z.coerce.number().min(1, "results must be 1 or greater").max(MAX_RESULTS, "results must be less than or equal to 1000").default(DEFAULT_RESULTS),
    page: z.coerce.number().min(1, "page must be 1 or greater").optional()
})