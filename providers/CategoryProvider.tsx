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

    return (
        <CategoriesContext.Provider
            value={{
                categories
            }}
        >
            {children}
        </CategoriesContext.Provider>
    )
}