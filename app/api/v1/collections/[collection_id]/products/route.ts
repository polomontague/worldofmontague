import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"
import { CollectionsDAO } from "@/dao/CollectionsDAO"

export const GET = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const { search, results, page } = Request.query(req, CollectionSchemas.collectionProducts.query)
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