import { CategoriesDAO } from "@/dao/CategoriesDAO"
import { HttpError } from "@/lib/HttpError"
import { Request } from "@/lib/Request"
import { Response } from "@/lib/Response"
import { CategorySchemas } from "@/schemas/categories"
import { NextRequest } from "next/server"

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
        return Response.internalServerError()
    }
}