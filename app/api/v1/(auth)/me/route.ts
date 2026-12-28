import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"

export const GET = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)

        return Response.ok({ user })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}