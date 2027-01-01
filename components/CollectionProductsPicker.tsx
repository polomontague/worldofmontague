"use client"
import { useCallback, useState } from "react"
import { ProductsService } from "@/services/products"
import { Product } from "@/types/Product"
import { CollectionProduct } from "@/types/CollectionProduct"
import { FieldFrame } from "./core/FieldFrame"
import { FieldLabel } from "./core/FieldLabel"
import { ListPicker } from "./core/ListPicker"
import { Textarea } from "./core/Textarea"

type CollectionProductsPickerProps = {
    error?: string,
    value: CollectionProduct[],
    onChange: (value: CollectionProduct[]) => void
}

export const CollectionProductsPicker = ({ error, value, onChange }: CollectionProductsPickerProps) => {
    const [results, setResults] = useState<Product[]>([])

    const handleSearchChange = useCallback(async (search: string) => {
        const body = await ProductsService.getProducts({ search })
        const products = body.success ? body.data.products : []
        setResults(products)
        return products.map(({ id, name }) => ({
            value: id,
            label: name
        }))
    }, [])

    const removeProduct = (productId: number) => {
        onChange(value.filter(({ product }) => product.id !== productId))
    }

    const toggleProduct = (productId: number) => {
        if (value.some(({ product }) => product.id === productId)) {
            removeProduct(productId)
            return
        }
        const product = results.find(({ id }) => id === productId)
        if (product) onChange([ ...value, { product, description: "" } ])
    }

    const updateDescription = (productId: number, description: string) => {
        onChange(value.map((selected) => selected.product.id === productId ? { ...selected, description } : selected))
    }

    return (
        <FieldFrame>
            <div>
                <FieldLabel label="Products" />
                <ListPicker
                    onSearchChange={handleSearchChange}
                    error={error}
                    value={value.map(({ product }) => product.id)}
                    onChange={toggleProduct}
                />
            </div>
            {value.map(({ product, description }) => (
                <div key={product.id}>
                    <Textarea
                        label={product.name}
                        placeholder="Why does this product belong in this edit?"
                        value={description}
                        onChange={(newDescription) => updateDescription(product.id, newDescription)}
                    />
                    <button type="button" onClick={() => removeProduct(product.id)}>Remove</button>
                </div>
            ))}
        </FieldFrame>
    )
}