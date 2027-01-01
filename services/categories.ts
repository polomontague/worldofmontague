import { API } from "@/lib/API"
import { Category } from "@/types/Category"
import { CategoryBody, GetCategoriesQuery } from "@/schemas/categories"
import { API_ROUTES } from "@/constants/api-routes"

export const CategoriesService = {
    createCategory: async (data: CategoryBody) => {
        return API.post<{ category: Category }>({
            endpoint: API_ROUTES.createCategory,
            body: data,
            authorize: true
        })
    },
    getCategories: async (options: GetCategoriesQuery) => {
        return API.get<{ categories: Category[] }>({
            endpoint: API_ROUTES.getCategories(options)
        })
    },
    updateCategory: async (categoryId: number, data: CategoryBody) => {
        return API.put<{ category: Category }>({
            endpoint: API_ROUTES.updateCategory(categoryId),
            body: data,
            authorize: true
        })
    }
}