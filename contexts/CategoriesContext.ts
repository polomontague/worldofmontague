import { createContext } from "react"
import { Category } from "@/types/Category"

export const CategoriesContext = createContext<{
    categories: Category[],
    addCategory: (category: Category) => void,
    replaceCategory: (category: Category) => void
}>({
    categories: [],
    addCategory: () => {},
    replaceCategory: () => {}
})