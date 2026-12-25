import { ROLES } from "@/constants/roles"
import { BrandsDAO } from "@/dao/BrandsDAO"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { ProductSchemas } from "@/schemas/products"
import { NextRequest } from "next/server"

export const POST = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { name, brand_id, description, image_url, url } = await Request.body(req, ProductSchemas.product.body)
        const products = await ProductsDAO.getProducts({ url })
        const existingProduct = products.length ? products[0] : undefined
        if (existingProduct) return Response.alreadyExists()
        const brand = await BrandsDAO.getBrandById(brand_id)
        if (!brand) return Response.childNotFound("Brand Does Not Exist")
        
        const product = await ProductsDAO.createProduct({
            name,
            brand_id,
            description,
            image_url,
            url
        })
        
        return Response.created({ product })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}

export const GET = async (req: NextRequest) => {
    try {
        const { search, brand_id, collection_id, results, page } = Request.query(req, ProductSchemas.products.query)

        const products = await ProductsDAO.getProducts({
            search,
            brand_id,
            collection_id,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ products })
    } catch (err) {
        console.log(err)
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}