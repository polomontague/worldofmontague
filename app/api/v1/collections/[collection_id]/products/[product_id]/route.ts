import { ROLES } from "@/constants/roles"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string, product_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id, product_id } = await Request.params(props, CollectionSchemas.collectionProduct.params)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()
        const products = await ProductsDAO.getProducts({ collection_id, product_ids: [product_id] })
        const product = products.length ? products[0] : undefined
        if (!product) return Response.relatedNotFound()

        await CollectionsDAO.removeProducts(collection_id, [product_id])

        return Response.ok({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}