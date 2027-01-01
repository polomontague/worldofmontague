import { NextRequest } from "next/server"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { CategorySchemas } from "@/schemas/categories"
import { Request } from "@/lib/Request"
import { CategoriesDAO } from "@/dao/CategoriesDAO"
import { Auth } from "@/lib/Auth"
import { ROLES } from "@/constants/roles"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Errors } from "@/lib/Errors"

export const POST = async (req: NextRequest) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { name, parent_id } = await Request.body(req, CategorySchemas.category.body)
        if ((await CategoriesDAO.getCategories({ name })).length) return Response.alreadyExists()
        if (parent_id && !await CategoriesDAO.getCategoryById(parent_id)) return Response.relatedNotFound()
        if (parent_id && (await ProductsDAO.getProducts({ category_id: parent_id })).length) return Response.relatedHasChildren()
        
        const category = await CategoriesDAO.createCategory({
            name,
            parent_id
        })

        return Response.created({ category })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const GET = async (req: NextRequest) => {
    try {
        const { search, leaves, results, page } = Request.query(req, CategorySchemas.categories.query)

        const categories = await CategoriesDAO.getCategories({
            search,
            leaves,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ categories })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}