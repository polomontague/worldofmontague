"use client"
import { ProductsContext } from "@/contexts/ProductsContext"
import { useContext } from "react"
import { ProductList } from "./ProductList"

export const Products = () => {
    const { products } = useContext(ProductsContext)

    return (
        <div>
            <ProductList products={products} />
        </div>
    )
}