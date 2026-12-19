import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { Request } from "@/lib/Request"
import { BrandSchemas } from "@/schemas/brands"
import { BrandsDAO } from "@/dao/BrandsDAO"
import { NextRequest } from "next/server"
import { Auth } from "@/lib/Auth"
import { ROLES } from "@/constants/roles"

export const POST = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { name, url } = await Request.body(req, BrandSchemas.brand.body)
        const brands = await BrandsDAO.getBrands({ url })
        const existingBrand = brands.length ? brands[0] : undefined
        if (existingBrand) return Response.alreadyExists()
        
        const brand = await BrandsDAO.createBrand({
            name,
            url
        })

        return Response.created({ brand })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}

export const GET = async (req: NextRequest) => {
    try {
        const { search, results, page } = Request.query(req, BrandSchemas.brands.query)
        
        const brands = await BrandsDAO.getBrands({
            search,
            limit: results,
            offset: page ? (page - 1) * results : undefined
        })

        return Response.ok({ brands })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}