import z from "zod"
import { Validation } from "@/lib/Validation"
import { COLUMN_LENGTHS } from "@/constants/column-lengths"

export const AuthSchemas = {
    register: {
        body: z.object({
            name: z.object({
                first: z.string("first must be a string").min(1, "first must be 1 or more characters").max(COLUMN_LENGTHS.users.first_name, `first must be ${COLUMN_LENGTHS.users.first_name} or fewer characters`),
                last: z.string("last must be a string").min(1, "last must be 1 or more characters").max(COLUMN_LENGTHS.users.last_name, `last must be ${COLUMN_LENGTHS.users.last_name} or fewer characters`)
            }),
            email: z.string("email must be a string").max(COLUMN_LENGTHS.users.email, `email must be ${COLUMN_LENGTHS.users.email} or fewer characters`).refine(value => Validation.email(value), "email must be a valid email"),
            password: z.string("password must be a string").refine(value => Validation.password(value), "password must be a valid password")
        })
    },
    login: {
        body: z.object({
            email: z.string("email must be a string").max(COLUMN_LENGTHS.users.email, `email must be ${COLUMN_LENGTHS.users.email} or fewer characters`).refine(value => Validation.email(value), "email must be a valid email"),
            password: z.string("password must be a string").refine(value => Validation.password(value), "password must be a valid password")
        })
    }
}


export type RegisterBody = z.infer<typeof AuthSchemas.register.body>
export type LoginBody = z.infer<typeof AuthSchemas.login.body>