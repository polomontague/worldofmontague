import { UsersDAO } from "@/dao/UsersDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { UserSchemas } from "@/schemas/users"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ user_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        const { user_id } = await Request.params(props, UserSchemas.user.params)
        if (user.id !== user_id) return Response.forbidden()
        const { email } = await Request.body(req, UserSchemas.user.email.body)
        const emailUsers = await UsersDAO.getUsers({ email })
        const emailUser = emailUsers.length ? emailUsers[0] : undefined
        if (emailUser && emailUser.id !== user_id) return Response.emailTaken()
        
        const email2 = await UsersDAO.updateEmail(user_id, email)

        return Response.ok({ email: email2 })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}