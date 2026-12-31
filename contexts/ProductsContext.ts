"use client"
import { createContext } from "react"
import { Product } from "@/types/Product"

export const ProductsContext = createContext<{
    products: Product[],
    addProduct: (product: Product) => void,
    replaceProduct: (product: Product) => void
}>({
    products: [],
    addProduct: () => {},
    replaceProduct: () => {}
})