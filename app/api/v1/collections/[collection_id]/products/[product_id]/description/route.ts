import { ROLES } from "@/constants/roles"
import { Auth } from "@/lib/Auth"
import { Errors } from "@/lib/Errors"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { NextRequest } from "next/server"
import { Request } from "@/lib/Request"
import { CollectionProductSchemas } from "@/schemas/collectionProducts"
import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string, product_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id, product_id } = await Request.params(props, CollectionProductSchemas.params)
        const body = await Request.body(req, CollectionProductSchemas.description.body)

        const description = await CollectionProductsDAO.updateDescription(collection_id, product_id, body.description)
        if (!description) return Response.notFound()

        return Response.ok({ description })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}