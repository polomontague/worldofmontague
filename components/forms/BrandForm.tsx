"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { Validation } from "@/lib/Validation"
import { BrandsService } from "@/services/brands"
import { BrandsContext } from "@/contexts/BrandsContext"
import { Brand } from "@/types/Brand"

type Create = {
    action: "create",
    onSuccess: () => void
}

type Update = {
    action: "update",
    brand: Brand,
    onSuccess: () => void
}

type BrandFormProps = Create | Update

export const BrandForm = (props: BrandFormProps) => {
    const { addBrand, replaceBrand } = useContext(BrandsContext)
    const updating = props.action === "update"

    return (
        <Form
            initialValues={{
                name: updating ? props.brand.name : "",
                url: updating ? props.brand.url : ""
            }}
            submitLabel={updating ? "Update Brand" : "Add Brand"}
            validate={({ name, url }) => ({
                name: !name ? "Name is required" : undefined,
                url: !Validation.url(url) ? "Invalid URL" : undefined
            })}
            onSubmit={(values) => updating ? BrandsService.updateBrand(props.brand.id, values) : BrandsService.createBrand(values)}
            onSuccess={({ brand }) => {
                if (updating) {
                    replaceBrand(brand)
                } else {
                    addBrand(brand)
                }
                props.onSuccess()
            }}
        >
            {(field) => (
                <>
                    <TextInput label="Name" placeholder="The Brand Name" {...field("name")} />
                    <TextInput label="Link" placeholder="The Homepage Link" {...field("url")} />
                </>
            )}
        </Form>
    )
}