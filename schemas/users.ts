import z from "zod"
import { PAGINATION } from "@/constants/pagination"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"
import { Validation } from "@/lib/Validation"

export const UserSchemas = {
    user: {
        params: z.object({
            user_id: z.coerce.number("user_id must be a number").min(1, "user_id must be 1 or greater")
        }),
        name: {
            body: z.object({
                first: z.string("first must be a string").min(1, "first must be 1 or more characters").max(COLUMN_LENGTHS.users.first_name, `first must be ${COLUMN_LENGTHS.users.first_name} or fewer characters`),
                last: z.string("last must be a string").min(1, "last must be 1 or more characters").max(COLUMN_LENGTHS.users.last_name, `last must be ${COLUMN_LENGTHS.users.last_name} or fewer characters`)
            })
        },
        email: {
            body: z.object({
                email: z.string("email must be a string").max(COLUMN_LENGTHS.users.email, `email must be ${COLUMN_LENGTHS.users.email} or fewer characters`).refine(value => Validation.email(value), "email must be a vaid email")
            })
        },
        password: {
            body: z.object({
                current_password: z.string("current_password must be a string").refine(value => Validation.password(value), "current_password must be a valid password"),
                new_password: z.string("new_password must be a string").refine(value => Validation.password(value), "new_password must be a valid password")
            })
        }
    },
    users: {
        query: z.object({
            search: z.preprocess(value => value || undefined, z.string().trim().min(1).optional()),
            results: z.preprocess(value => value || undefined, z.coerce.number("results must be a number").min(1, "results must be 1 or greater").max(PAGINATION.results.max, `results must be less than or equal to ${PAGINATION.results.max}`).default(PAGINATION.results.default)),
            page: z.preprocess(value => value || undefined, z.coerce.number("page must be a number").min(1, "page must be 1 or greater").default(1))
        })
    }
}

export type UserNameBody = z.infer<typeof UserSchemas.user.name.body>
export type UserEmailBody = z.infer<typeof UserSchemas.user.email.body>
export type UserPasswordBody = z.infer<typeof UserSchemas.user.password.body>