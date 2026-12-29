import { ROLES } from "@/constants/roles"
import { Auth } from "@/lib/Auth"
import { Errors } from "@/lib/Errors"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { NextRequest } from "next/server"
import { Request } from "@/lib/Request"
import { CollectionProductSchemas } from "@/schemas/collectionProducts"
import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string, product_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id, product_id } = await Request.params(props, CollectionProductSchemas.params)

        const product = await CollectionProductsDAO.deleteCollectionProduct(collection_id, product_id)
        if (!product) return Response.notFound()

        return Response.ok({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}