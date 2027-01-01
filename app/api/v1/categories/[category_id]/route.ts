import { ROLES } from "@/constants/roles"
import { CategoriesDAO } from "@/dao/CategoriesDAO"
import { Auth } from "@/lib/Auth"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CategorySchemas } from "@/schemas/categories"
import { NextRequest } from "next/server"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { Errors } from "@/lib/Errors"

export const GET = async (req: NextRequest, props: {
    params: Promise<{ category_id: string}>
}) => {
    try {
        const { category_id } = await Request.params(props, CategorySchemas.category.params)

        const category = await CategoriesDAO.getCategoryById(category_id)
        if (!category) return Response.notFound()

        return Response.ok({ category })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const PUT = async (req: NextRequest, props: {
    params: Promise<{ category_id: string}>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { category_id } = await Request.params(props, CategorySchemas.category.params)
        const { name, parent_id } = await Request.body(req, CategorySchemas.category.body)
        if (parent_id === category_id) return Response.validationError({
            parent_id: "parent_id must be different from category_id"
        })
        if (!await CategoriesDAO.getCategoryById(category_id)) return Response.notFound()
        const existingCategories = await CategoriesDAO.getCategories({ name })
        const existingCategory = existingCategories.length ? existingCategories[0] : undefined
        if (existingCategory && existingCategory.id !== category_id) return Response.alreadyExists()
        if (parent_id && !await CategoriesDAO.getCategoryById(parent_id)) return Response.relatedNotFound()
        if (parent_id && await CategoriesDAO.isDescendant(parent_id, category_id)) return Response.validationError({
            parent_id: "parent_id must not be a descendant of category_id"
        })
        if (parent_id && (await ProductsDAO.getProducts({ category_id: parent_id })).length) return Response.relatedHasChildren()

        const category = await CategoriesDAO.updateCategory(category_id, {
            name,
            parent_id
        })
        
        return Response.ok({ category })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}

export const DELETE = async (req: NextRequest, props: {
    params: Promise<{ category_id: string}>
}) => {
    try {
        const user = await Auth.authenticate(req)
        if (user.role !== ROLES.admin) return Response.forbidden()
        const { category_id } = await Request.params(props, CategorySchemas.category.params)
        if ((await CategoriesDAO.getCategories({ parent_id: category_id })).length) return Response.hasChildren()

        const category = await CategoriesDAO.deleteCategory(category_id)
        if (!category) return Response.notFound()

        return Response.ok({ category })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        Errors.handle(err)
        return Response.internalServerError()
    }
}