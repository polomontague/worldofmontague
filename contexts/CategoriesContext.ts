import { createContext } from "react"
import { Category } from "@/types/Category"

export const CategoriesContext = createContext<{
    categories: Category[]
}>({
    categories: []
})