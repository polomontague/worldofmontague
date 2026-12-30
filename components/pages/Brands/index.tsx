"use client"
import { BrandsContext } from "@/contexts/BrandsContext"
import { useContext, useState } from "react"
import { BrandList } from "./BrandList"
import { Modal } from "@/components/core/Modal"
import { BrandForm } from "@/components/forms/BrandForm"
import { Brand } from "@/types/Brand"

export const Brands = () => {
    const { brands } = useContext(BrandsContext)
    const [addModalOpen, setAddModalOpen] = useState(false)
    const [currentBrand, setCurrentBrand] = useState<Brand | undefined>(undefined)
    const [editModalOpen, setEditModalOpen] = useState(false)

    const handleRequestEdit = (brand: Brand) => {
        setCurrentBrand(brand)
        setEditModalOpen(true)
    }

    return (
        <div>
            <button onClick={() => setAddModalOpen(true)}>Add Brand</button>
            <BrandList
                brands={brands}
                onRequestEdit={handleRequestEdit}
            />
            <Modal heading="Add Brand" open={addModalOpen} onRequestClose={() => setAddModalOpen(false)}>
                <BrandForm
                    action="create"
                    onSuccess={() => setAddModalOpen(false)}
                />
            </Modal>
            {currentBrand ? (
                <Modal heading="Edit Brand" open={editModalOpen} onRequestClose={() => setEditModalOpen(false)}>
                    <BrandForm
                        action="update"
                        brand={currentBrand}
                        onSuccess={() => setEditModalOpen(false)}
                    />
                </Modal>
            ) : null}
        </div>
    )
}