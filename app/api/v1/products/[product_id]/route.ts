import { ProductsDAO } from "@/dao/ProductsDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { ProductSchemas } from "@/schemas/products"
import { NextRequest } from "next/server"

export const GET = async (req: NextRequest, props: {
    params: Promise<{ product_id: string }>
}) => {
    try {
        const { product_id } = await Request.params(props, ProductSchemas.product.params)

        const product = await ProductsDAO.getProductById(product_id)
        if (!product) return Response.notFound()

        return Response.ok({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}