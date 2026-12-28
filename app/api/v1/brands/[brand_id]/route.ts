import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { NextRequest } from "next/server"
import { BrandSchemas } from "@/schemas/brands"
import { BrandsDAO } from "@/dao/BrandsDAO"
import { Auth } from "@/lib/Auth"
import { ROLES } from "@/constants/roles"
import { Errors } from "@/lib/Errors"

export const GET = async (req: NextRequest, props: {
    params: Promise<{ brand_id: string }>
}) => {
    try {
        const { brand_id } = await Request.params(props, BrandSchemas.brand.params)
        
        const brand = await BrandsDAO.getBrandById(brand_id)
        if (!brand) return Response.notFound()

        return Response.ok({ brand })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ brand_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { brand_id } = await Request.params(props, BrandSchemas.brand.params)
        const { name, url } = await Request.body(req, BrandSchemas.brand.body)
        if (!await BrandsDAO.getBrandById(brand_id)) return Response.notFound()
        const brands = await BrandsDAO.getBrands({ url })
        const existingBrand = brands.length ? brands[0] : undefined
        if (existingBrand && existingBrand.id !== brand_id) return Response.alreadyExists()
        
        const brand = await BrandsDAO.updateBrand(brand_id, {
            name,
            url
        })

        return Response.ok({ brand })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
        
    }
}

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ brand_id: string }>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { brand_id } = await Request.params(props, BrandSchemas.brand.params)
        
        const brand = await BrandsDAO.deleteBrand(brand_id)
        if (!brand) return Response.notFound()

        return Response.ok({ brand })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}