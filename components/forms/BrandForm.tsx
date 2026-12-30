"use client"
import { useState, useContext, useEffect } from "react"
import Form from "../core/Form"
import { TextInput } from "../core/TextInput"
import { FieldFrame } from "../core/FieldFrame"
import { Button } from "../core/Button"
import { Validation } from "@/lib/Validation"
import { BrandsService } from "@/services/brands"
import { BrandsContext } from "@/contexts/BrandsContext"
import { FormError } from "../core/FormError"
import { Brand } from "@/types/Brand"

type FieldErrors = {
    name?: string,
    url?: string
}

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
    const [name, setName] = useState("")
    const [url, setUrl] = useState("")
    const [loading, setLoading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
    const [formError, setFormError] = useState("")
    const { addBrand, replaceBrand } = useContext(BrandsContext)

    useEffect(() => {
        if (props.action === "update") {
            setName(props.brand.name)
            setUrl(props.brand.url)
        }
    }, [props.action === "update" ? props.brand : null])

    const validate = (): FieldErrors => ({
        name: !name ? "Name is required" : undefined,
        url: !Validation.url(url) ? "Invalid URL" : undefined
    })

    const handleSubmit = () => {
        setFormError("")
        const errors = validate()
        setFieldErrors(errors)
        if (errors.name || errors.url) return
        setLoading(true)
        if (props.action === "create") {
            BrandsService.createBrand({
                name,
                url
            }).then(body => {
                setLoading(false)
                if (body.success) {
                    clear()
                    addBrand(body.data.brand)
                    props.onSuccess()
                } else {
                    setFormError(body.error.message)
                }
            })
        }
        if (props.action === "update") {
            BrandsService.updateBrand(props.brand.id, {
                name,
                url
            }).then(body => {
                setLoading(false)
                if (body.success) {
                    replaceBrand(body.data.brand)
                    props.onSuccess()
                } else {
                    setFormError(body.error.message)
                }
            })
        }
    }

    const clear = () => {
        setName("")
        setUrl("")
    }

    return (
        <Form onSubmit={handleSubmit}>
            <FieldFrame>
                {formError ? <FormError message={formError} /> : null}
                <TextInput label="Name" placeholder="The Brand Name" error={fieldErrors.name} value={name} onChange={setName} />
                <TextInput label="Link" placeholder="The Homepage Link" error={fieldErrors.url} value={url} onChange={setUrl} />
                <Button disabled={loading} label={props.action === "create" ? "Add Product" : "Update Product"} />
            </FieldFrame>
        </Form>
    )
}