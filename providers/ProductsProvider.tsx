"use client"
import { ProductsContext } from "@/contexts/ProductsContext"
import { Product } from "@/types/Product"
import { ReactNode, useState, useEffect } from "react"
import { ProductsService } from "@/services/products"

type ProductsProviderProps = {
    children: ReactNode
}

export const ProductsProvider = ({ children }: ProductsProviderProps) => {
    const [products, setProducts] = useState<Product[]>([])

    useEffect(() => {
        ProductsService.getProducts({}).then(body => {
            if (body.success) {
                setProducts(body.data.products)
            }
        })
    }, [])

    return (
        <ProductsContext.Provider
            value={{
                products,
                setProducts
            }}
        >
            {children}
        </ProductsContext.Provider>
    )
}