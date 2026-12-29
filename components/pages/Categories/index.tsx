"use client"
import { useContext } from "react"
import { CategoriesContext } from "@/contexts/CategoriesContext"
import { CategoryList } from "./CategoryList"

export const Categories = () => {
    const { categories } = useContext(CategoriesContext)

    return (
        <div>
            <CategoryList categories={categories} />
        </div>
    )
}