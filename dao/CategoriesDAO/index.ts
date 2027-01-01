import { Category } from "@/types/Category"
import { categoriesBaseQuery } from "./categoriesBaseQuery"
import { assembleCategory } from "./assembleCategory"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"

type CategoryData = Omit<Category, "id" | "slug">

type GetCategoriesOptions = {
    search?: string,
    name?: string,
    parent_id?: number,
    leaves?: boolean,
    limit?: number,
    offset?: number
}

export const CategoriesDAO = {
    createCategory: async ({ name, parent_id }: CategoryData): Promise<Category> => {
        const result = await categoriesBaseQuery().create({
            name,
            parent_id
        })
        return assembleCategory(result)
    },
    getCategoryById: async (categoryId: number): Promise<Category | undefined> => {
        const result = await categoriesBaseQuery().where({
            id: categoryId
        }).first()
        return result ? assembleCategory(result) : undefined
    },
    getCategories: async ({ search, name, parent_id, leaves, limit, offset }: GetCategoriesOptions): Promise<Category[]> => {
        let query = categoriesBaseQuery()
        if (search) query = query.using.categories_search(websearchToTsquery(search))
        if (name) query = query.where({ name })
        if (parent_id) query = query.where({ parent_id })
        if (leaves) query = query.where(category => category.children.none())
        if (limit) query = query.limit(limit)
        if (offset) query = query.offset(offset)
        const results = await query.all()
        return results.map(assembleCategory)
    },
    isDescendant: async (categoryId: number, ancestorId: number): Promise<boolean> => {
        const visited = new Set<number>()
        let category = await CategoriesDAO.getCategoryById(categoryId)
        while (category?.parent_id && !visited.has(category.id)) {
            if (category.parent_id === ancestorId) return true
            visited.add(category.id)
            category = await CategoriesDAO.getCategoryById(category.parent_id)
        }
        return false
    },
    updateCategory: async (categoryId: number, { name, parent_id }: CategoryData): Promise<Category | undefined> => {
        const result = await categoriesBaseQuery().where({
            id: categoryId
        }).updateFirst({
            name,
            parent_id: parent_id ?? null
        })
        return result ? assembleCategory(result) : undefined
    },
    deleteCategory: async (categoryId: number): Promise<Category | undefined> => {
        const result = await categoriesBaseQuery().where({
            id: categoryId
        }).deleteFirst()
        return result ? assembleCategory(result) : undefined
    }
}