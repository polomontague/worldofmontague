"use client"
import { CategoriesService } from "@/services/categories"
import { ListPicker } from "./core/ListPicker"

type ParentCategoryPickerProps = {
    categoryId?: number,
    error?: string,
    value: number,
    onChange: (value: number) => void
}

export const ParentCategoryPicker = ({ categoryId, error, value, onChange }: ParentCategoryPickerProps) => {
    return (
        <ListPicker
            onSearchChange={async (search) => CategoriesService.getCategories({ search }).then(body => {
                const categories = body.success ? body.data.categories : []
                return [
                    { value: 0, label: "No Parent" },
                    ...categories.filter(({ id }) => id !== categoryId).map(({ id, name }) => ({
                        value: id,
                        label: name
                    }))
                ]
            })}
            error={error}
            value={value}
            onChange={onChange}
        />
    )
}