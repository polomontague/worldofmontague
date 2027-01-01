"use client"
import { CategoriesContext } from "@/contexts/CategoriesContext"
import { useContext, useState } from "react"
import { CategoryList } from "./CategoryList"
import { Modal } from "@/components/core/Modal"
import { CategoryForm } from "@/components/forms/CategoryForm"
import { Category } from "@/types/Category"

export const Categories = () => {
    const { categories } = useContext(CategoriesContext)
    const [addModalOpen, setAddModalOpen] = useState(false)
    const [currentCategory, setCurrentCategory] = useState<Category | undefined>(undefined)
    const [editModalOpen, setEditModalOpen] = useState(false)

    const handleRequestEdit = (category: Category) => {
        setCurrentCategory(category)
        setEditModalOpen(true)
    }

    return (
        <div>
            <button onClick={() => setAddModalOpen(true)}>Add Category</button>
            <CategoryList
                categories={categories}
                onRequestEdit={handleRequestEdit}
            />
            <Modal heading="Add Category" open={addModalOpen} onRequestClose={() => setAddModalOpen(false)}>
                <CategoryForm
                    action="create"
                    onSuccess={() => setAddModalOpen(false)}
                />
            </Modal>
            {currentCategory ? (
                <Modal heading="Edit Category" open={editModalOpen} onRequestClose={() => setEditModalOpen(false)}>
                    <CategoryForm
                        action="update"
                        category={currentCategory}
                        onSuccess={() => setEditModalOpen(false)}
                    />
                </Modal>
            ) : null}
        </div>
    )
}