import { ROLES } from "@/constants/roles"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CollectionSchemas } from "@/schemas/collections"
import { NextRequest } from "next/server"
import { Errors } from "@/lib/Errors"
import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"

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
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const { name, description } = await Request.body(req, CollectionSchemas.collection.body)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()
        const collections = await CollectionsDAO.getCollections({ name })
        const existingCollection = collections.length ? collections[0] : undefined
        if (existingCollection && existingCollection.id !== collection_id) return Response.alreadyExists()

        const collection = await CollectionsDAO.updateCollection(collection_id, {
            name,
            description
        })

        return Response.ok({ collection })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const products = await CollectionProductsDAO.getCollectionProducts({ collection_id })
        if (products.length) return Response.hasChildren()
        
        const collection = await CollectionsDAO.deleteCollection(collection_id)
        if (!collection) return Response.notFound()

        return Response.ok({ collection })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}