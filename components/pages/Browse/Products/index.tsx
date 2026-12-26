"use client"
import { ProductsService } from "@/services/products"
import { Product } from "@/types/Product"
import { useEffect, useState } from "react"
import { ProductList } from "./ProductList"

export const Products = () => {
    const [products, setProducts] = useState<Product[]>([])

    useEffect(() => {
        ProductsService.getProducts({}).then(body => {
            if (body.success) {
                setProducts(body.data.products)
            }
        })
    }, [])

    return (
        <ProductList products={products} />
    )
}