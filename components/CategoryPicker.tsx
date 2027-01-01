"use client"
import { CategoriesService } from "@/services/categories"
import { ListPicker } from "./core/ListPicker"

type CategoryPickerProps = {
    error?: string,
    value: number,
    onChange: (value: number) => void
}

export const CategoryPicker = ({ error, value, onChange }: CategoryPickerProps) => {
    return (
        <ListPicker
            onSearchChange={async (search) => CategoriesService.getCategories({ search, leaves: true }).then(body => {
                if (body.success) {
                    return body.data.categories.map(({ id, name }) => ({
                        value: id,
                        label: name
                    }))
                } else {
                    return []
                }
            })}
            error={error}
            value={value}
            onChange={onChange}
        />
    )
}