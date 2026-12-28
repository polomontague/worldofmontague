import { ROLES } from "@/constants/roles"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { ProductSchemas } from "@/schemas/products"
import { NextRequest } from "next/server"
import { BrandsDAO } from "@/dao/BrandsDAO"
import { CategoriesDAO } from "@/dao/CategoriesDAO"
import { Errors } from "@/lib/Errors"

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
        Errors.handle(err)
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
        const { name, brand_id, category_id, description, image_url, url } = await Request.body(req, ProductSchemas.product.body)
        if (!await ProductsDAO.getProductById(product_id)) return Response.notFound()
        const products = await ProductsDAO.getProducts({ url })
        const existingProduct = products.length ? products[0] : undefined
        if (existingProduct && existingProduct.id !== product_id) return Response.alreadyExists()
        if (!await BrandsDAO.getBrandById(brand_id)) return Response.relatedNotFound()
        if (!await CategoriesDAO.getCategoryById(category_id)) return Response.relatedNotFound()
        if ((await CategoriesDAO.getCategories({ parent_id: category_id })).length) return Response.relatedHasChildren()

        const product = await ProductsDAO.updateProduct(product_id, {
            name,
            brand_id,
            category_id,
            description,
            image_url,
            url
        })

        return Response.ok({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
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
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}