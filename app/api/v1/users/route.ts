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
        const { search, results, page } = Request.query(req, UserSchemas.users.query)

        const users = await UsersDAO.getUsers({
            search,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ users })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}