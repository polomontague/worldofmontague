"use client"
import { Brand } from "@/types/Brand"
import { createContext } from "react"

export const BrandsContext = createContext<{
    brands: Brand[]
}>({
    brands: []
})