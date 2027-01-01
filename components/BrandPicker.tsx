"use client"
import { BrandsService } from "@/services/brands"
import { ListPicker } from "./core/ListPicker"

type BrandPickerProps = {
    error?: string,
    value: number,
    onChange: (value: number) => void
}

export const BrandPicker = ({ error, value, onChange }: BrandPickerProps) => {
    return (
        <ListPicker
            onSearchChange={async (search) => BrandsService.getBrands({ search }).then(body => {
                if (body.success) {
                    return body.data.brands.map(({ id, name }) => ({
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