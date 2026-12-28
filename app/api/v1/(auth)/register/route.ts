import { UsersDAO } from "@/dao/UsersDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { AuthSchemas } from "@/schemas/auth"
import { NextRequest } from "next/server"
import { Auth } from "@/lib/Auth"
import { JWT } from "@/constants/jwt"
import { Errors } from "@/lib/Errors"

export const POST = async (req: NextRequest) => {
    try {
        const { name, email, password } = await Request.body(req, AuthSchemas.register.body)
        const users = await UsersDAO.getUsers({ email })
        if (users.length) throw new HttpError(Response.emailTaken()) // Validate that email is not already in database

        const hashedPassword = await Auth.hashPassword(password)
        const user = await UsersDAO.createUser({
            name,
            email,
            password: hashedPassword
        })
        const expires = JWT.login_expires
        const token = Auth.signToken(user, expires)

        return Response.created({
            user,
            token,
            type: "JWT",
            expires
        })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}