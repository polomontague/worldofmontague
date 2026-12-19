import { UsersDAO } from "@/dao/UsersDAO"
import { Auth } from "@/lib/Auth"
import { NextRequest } from "next/server"
import { Request } from "@/lib/Request"
import { UserSchemas } from "@/schemas/users"
import { Response } from "@/lib/Response"
import { HttpError } from "@/lib/HttpError"
import { ROLES } from "@/constants/roles"

export const GET = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const query = Request.query(req, UserSchemas.users.query)

        const users = await UsersDAO.getUsers({
            search: query.search,
            email: query.email,
            limit: query.results,
            offset: query.page ? (query.page - 1) * query.results : undefined
        })

        return Response.ok({ users })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}