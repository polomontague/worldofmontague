import { NextRequest } from "next/server"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { Request } from "@/lib/Request"
import { Auth } from "@/lib/Auth"
import { ROLES } from "@/constants/roles"
import { CollectionsDAO } from "@/dao/CollectionsDAO"

export const POST = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { name } = await Request.body(req, CollectionSchemas.collection.body)
        const collections = await CollectionsDAO.getCollections({ name })
        const existingCollection = collections.length ? collections[0] : undefined
        if (existingCollection) return Response.alreadyExists()

        const collection = await CollectionsDAO.createCollection({
            name
        })

        return Response.created({ collection })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}

