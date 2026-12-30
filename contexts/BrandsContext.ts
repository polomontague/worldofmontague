"use client"
import { Brand } from "@/types/Brand"
import { createContext } from "react"

export const BrandsContext = createContext<{
    brands: Brand[],
    addBrand: (brand: Brand) => void,
    replaceBrand: (brand: Brand) => void
}>({
    brands: [],
    addBrand: () => {},
    replaceBrand: () => {}
})