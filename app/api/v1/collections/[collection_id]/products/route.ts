import { ROLES } from "@/constants/roles"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Auth } from "@/lib/Auth"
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
        const { search, results, page } = Request.query(req, CollectionSchemas.collectionProducts.query)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()

        const products = await ProductsDAO.getProducts({
            search,
            collection_id,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ products })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}

export const POST = async (req: NextRequest, props: {
    params: Promise<{ collection_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { collection_id } = await Request.params(props, CollectionSchemas.collection.params)
        const { product_ids } = await Request.body(req, CollectionSchemas.collectionProducts.body)
        if (!await CollectionsDAO.getCollectionById(collection_id)) return Response.notFound()
        const products = await ProductsDAO.getProducts({ product_ids })
        if (products.length !== product_ids.length) return Response.childNotFound()
        const existingProducts = await ProductsDAO.getProducts({ collection_id, product_ids })
        const existingProductIds = existingProducts.map((product) => product.id)
        const newProductIds = product_ids.filter((productId) => !existingProductIds.includes(productId))

        if (newProductIds.length) await CollectionsDAO.addProducts(collection_id, newProductIds)

        return Response.ok({ products })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}