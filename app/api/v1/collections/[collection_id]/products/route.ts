import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { CollectionProductSchemas } from "@/schemas/collectionProducts"
import { Auth } from "@/lib/Auth"
import { ROLES } from "@/constants/roles"
import { ProductsDAO } from "@/dao/ProductsDAO"

export const POST = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const { product_id, description } = await Request.body(req, CollectionProductSchemas.body)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()
        if (!await ProductsDAO.getProductById(product_id)) return Response.notFound()
        if (await CollectionProductsDAO.getCollectionProductByCollectionIdAndProductId(collection_id, product_id)) return Response.alreadyExists()
        
        const product = await CollectionProductsDAO.createCollectionProduct({
            collection_id,
            product_id,
            description
        })
    
        return Response.created({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const GET = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const { search, results, page } = Request.query(req, CollectionProductSchemas.query)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()

        const products = await CollectionProductsDAO.getCollectionProducts({
            search,
            collection_id,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ products })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}