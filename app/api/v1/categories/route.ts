import { NextRequest } from "next/server"
import { HttpError } from "@/lib/HttpError"
import { Response } from "@/lib/Response"
import { CategorySchemas } from "@/schemas/categories"
import { Request } from "@/lib/Request"
import { CategoriesDAO } from "@/dao/CategoriesDAO"

export const GET = async (req: NextRequest) => {
    try {
        const { search, results, page } = Request.query(req, CategorySchemas.categories.query)

        const categories = await CategoriesDAO.getCategories({
            search,
            limit: results,
            offset: (page - 1) * results
        })

        return Response.ok({ categories })
    } catch (err) {
        if (err instanceof HttpError) return err.response
        return Response.internalServerError()
    }
}