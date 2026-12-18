import { UsersDAO } from "@/dao/UsersDAO"
import { Auth } from "@/lib/Auth"
import { NextRequest } from "next/server"
import { Request } from "@/lib/Request"
import { usersQuerySchema } from "@/schemas/users"
import { Response } from "@/lib/Response"
import { HttpError } from "@/lib/HttpError"

export const GET = async (req: NextRequest) => {
    try {
        const query = Request.query(req, usersQuerySchema)
        const user = await Auth.authenticate(req)
        if (user.role !== "admin") return Response.forbidden()

        const users = await UsersDAO.getUsers({
            search: query.search,
            email: query.email,
            limit: query.results,
            offset: query.page ? query.page * query.results : undefined
        })

        return Response.ok({ users })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}