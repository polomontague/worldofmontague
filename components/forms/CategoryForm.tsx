"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { CategoriesService } from "@/services/categories"
import { CategoriesContext } from "@/contexts/CategoriesContext"
import { Category } from "@/types/Category"
import { ParentCategoryPicker } from "../ParentCategoryPicker"

type Create = {
    action: "create",
    onSuccess: () => void
}

type Update = {
    action: "update",
    category: Category,
    onSuccess: () => void
}

type CategoryFormProps = Create | Update

export const CategoryForm = (props: CategoryFormProps) => {
    const { addCategory, replaceCategory } = useContext(CategoriesContext)
    const updating = props.action === "update"

    return (
        <Form
            initialValues={{
                name: updating ? props.category.name : "",
                parent_id: updating ? props.category.parent_id ?? 0 : 0
            }}
            submitLabel={updating ? "Update Category" : "Add Category"}
            validate={({ name }) => ({
                name: !name ? "Name is required" : undefined
            })}
            onSubmit={({ name, parent_id }) => {
                const data = {
                    name,
                    parent_id: parent_id || undefined
                }
                return updating ? CategoriesService.updateCategory(props.category.id, data) : CategoriesService.createCategory(data)
            }}
            onSuccess={({ category }) => {
                if (updating) {
                    replaceCategory(category)
                } else {
                    addCategory(category)
                }
                props.onSuccess()
            }}
        >
            {(field) => (
                <>
                    <TextInput label="Name" placeholder="The Category Name" {...field("name")} />
                    <ParentCategoryPicker categoryId={updating ? props.category.id : undefined} {...field("parent_id")} />
                </>
            )}
        </Form>
    )
}