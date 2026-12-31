"use client"
import { ProductsContext } from "@/contexts/ProductsContext"
import { useContext, useState } from "react"
import { ProductList } from "./ProductList"
import { Modal } from "@/components/core/Modal"
import { ProductForm } from "@/components/forms/ProductForm"
import { Product } from "@/types/Product"

export const Products = () => {
    const { products } = useContext(ProductsContext)
    const [addModalOpen, setAddModalOpen] = useState(false)
    const [currentProduct, setCurrentProduct] = useState<Product | undefined>(undefined)
    const [editModalOpen, setEditModalOpen] = useState(false)

    const handleRequestEdit = (product: Product) => {
        setCurrentProduct(product)
        setEditModalOpen(true)
    }

    return (
        <div>
            <button onClick={() => setAddModalOpen(true)}>Add Product</button>
            <ProductList products={products} onRequestEdit={handleRequestEdit} />
            <Modal heading="Add Product" open={addModalOpen} onRequestClose={() => setAddModalOpen(false)}>
                <ProductForm action="create" onSuccess={() => setAddModalOpen(false)} />
            </Modal>
            {currentProduct ? (
                <Modal heading="Edit Product" open={editModalOpen} onRequestClose={() => setEditModalOpen(false)}>
                    <ProductForm
                        action="update"
                        product={currentProduct}
                        onSuccess={() => setEditModalOpen(false)}
                    />
                </Modal>
            ) : null}
        </div>
    )
}