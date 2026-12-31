"use client"
import { ProductsContext } from "@/contexts/ProductsContext"
import { useContext, useState } from "react"
import { ProductList } from "./ProductList"
import { Modal } from "@/components/core/Modal"
import { ProductForm } from "@/components/forms/ProductForm"

export const Products = () => {
    const { products } = useContext(ProductsContext)
    const [addModalOpen, setAddModalOpen] = useState(false)

    return (
        <div>
            <button onClick={() => setAddModalOpen(true)}>Add Product</button>
            <ProductList products={products} />
            <Modal heading="Add Product" open={addModalOpen} onRequestClose={() => setAddModalOpen(false)}>
                <ProductForm action="create" onSuccess={() => setAddModalOpen(false)} />
            </Modal>
        </div>
    )
}