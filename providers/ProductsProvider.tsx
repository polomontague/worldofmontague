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

    const addProduct = (product: Product) => {
        setProducts([ ...products, product ])
    }

    const replaceProduct = (product: Product) => {
        const newProducts = [ ...products ]
        const index = newProducts.findIndex(({ id }) => id === product.id)
        newProducts[index] = product
        setProducts(newProducts)
    }

    return (
        <ProductsContext.Provider
            value={{
                products,
                addProduct,
                replaceProduct
            }}
        >
            {children}
        </ProductsContext.Provider>
    )
}