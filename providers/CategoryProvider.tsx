"use client"
import { CategoriesContext } from "@/contexts/CategoriesContext"
import { ReactNode, useEffect, useState } from "react"
import { CategoriesService } from "@/services/categories"
import { Category } from "@/types/Category"

type CategoriesProviderProps = {
    children: ReactNode
}

export const CategoriesProvider = ({ children }: CategoriesProviderProps) => {
    const [categories, setCategories] = useState<Category[]>([])
    
    useEffect(() => {
        CategoriesService.getCategories({}).then(body => {
            if (body.success) {
                setCategories(body.data.categories)
            }
        })
    }, [])

    const addCategory = (category: Category) => {
        setCategories([ ...categories, category ])
    }

    const replaceCategory = (category: Category) => {
        const newCategories = [ ...categories ]
        const index = newCategories.findIndex(({ id }) => id === category.id)
        newCategories[index] = category
        setCategories(newCategories)
    }

    return (
        <CategoriesContext.Provider
            value={{
                categories,
                addCategory,
                replaceCategory
            }}
        >
            {children}
        </CategoriesContext.Provider>
    )
}