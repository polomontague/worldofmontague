import { API } from "@/lib/API"
import { Category } from "@/types/Category"
import { GetCategoriesQuery } from "@/schemas/categories"
import { API_ROUTES } from "@/constants/api-routes"

export const CategoriesService = {
    getCategories: async (options: GetCategoriesQuery) => {
        return API.get<{ categories: Category[] }>({
            endpoint: API_ROUTES.getCategories(options)
        })
    }
}