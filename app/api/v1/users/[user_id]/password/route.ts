import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { UserSchemas } from "@/schemas/users"
import { NextRequest } from "next/server"
import { UsersDAO } from "@/dao/UsersDAO"
import { Errors } from "@/lib/Errors"

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ user_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        const { user_id } = await Request.params(props, UserSchemas.user.params)
        if (user.id !== user_id) return Response.forbidden()
        const { current_password, new_password } = await Request.body(req, UserSchemas.user.password.body)
        const password = (await UsersDAO.getPasswordByUserId(user.id))!
        if (!await Auth.comparePasswords({ raw: current_password, hashed: password })) return Response.incorrectCredentials()
        
        const hashedPassword = await Auth.hashPassword(new_password)
        await UsersDAO.updatePassword(user_id, hashedPassword)
        
        return Response.ok()
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}