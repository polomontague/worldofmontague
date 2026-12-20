import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { NextRequest } from "next/server"

export const GET = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)

        const collection = await CollectionsDAO.getCollectionById(collection_id)
        if (!collection) return Response.notFound()

        return Response.ok({ collection })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}