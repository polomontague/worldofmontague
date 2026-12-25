import { ROLES } from "@/constants/roles"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { ProductSchemas } from "@/schemas/products"
import { NextRequest } from "next/server"
import { BrandsDAO } from "@/dao/BrandsDAO"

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

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ product_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { product_id } = await Request.params(props, ProductSchemas.product.params)
        const { name, description, brand_id, images, url } = await Request.body(req, ProductSchemas.product.body)
        if (!await ProductsDAO.getProductById(product_id)) return Response.notFound()
        const products = await ProductsDAO.getProducts({ url })
        const existingProduct = products.length ? products[0] : undefined
        if (existingProduct && existingProduct.id !== product_id) return Response.alreadyExists()
        const brand = await BrandsDAO.getBrandById(brand_id)
        if (!brand) return Response.childNotFound("Brand Does Not Exist")

        const product = await ProductsDAO.updateProduct(product_id, {
            name,
            description,
            brand_id,
            images,
            url
        })

        return Response.ok({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ product_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { product_id } = await Request.params(props, ProductSchemas.product.params)

        const product = await ProductsDAO.deleteProduct(product_id)
        if (!product) return Response.notFound()

        return Response.ok({ product })
    } catch (err) {
        console.log(err)
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}