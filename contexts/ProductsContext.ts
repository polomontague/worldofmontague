"use client"
import { createContext, Dispatch, SetStateAction } from "react"
import { Product } from "@/types/Product"

export const ProductsContext = createContext<{
    products: Product[],
    setProducts: Dispatch<SetStateAction<Product[]>>
}>({
    products: [],
    setProducts: () => {}
})