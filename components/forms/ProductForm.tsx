"use client"
import { useState, useContext, useEffect } from "react"
import Form from "../core/Form"
import { TextInput } from "../core/TextInput"
import { FieldFrame } from "../core/FieldFrame"
import { Button } from "../core/Button"
import { Validation } from "@/lib/Validation"
import { ProductsService } from "@/services/products"
import { ProductsContext } from "@/contexts/ProductsContext"
import { FormError } from "../core/FormError"
import { Product } from "@/types/Product"
import { Textarea } from "../core/Textarea"
import { ImagePicker } from "../core/ImagePicker"
import { BrandPicker } from "../BrandPicker"
import { CategoryPicker } from "../CategoryPicker"

type FieldErrors = {
    name?: string,
    brandId?: string,
    categoryId?: string,
    description?: string,
    imageUrl?: string,
    url?: string
}

type Create = {
    action: "create",
    onSuccess: () => void
}

type Update = {
    action: "update",
    product: Product,
    onSuccess: () => void
}

type ProductFormProps = Create | Update

export const ProductForm = (props: ProductFormProps) => {
    const [name, setName] = useState("")
    const [brandId, setBrandId] = useState(0)
    const [categoryId, setCategoryId] = useState(0)
    const [description, setDescription] = useState("")
    const [imageUrl, setImageUrl] = useState("")
    const [url, setUrl] = useState("")
    const [loading, setLoading] = useState(false)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
    const [formError, setFormError] = useState("")
    const { addProduct, replaceProduct } = useContext(ProductsContext)

    useEffect(() => {
        if (props.action === "update") {
            const { name, brand, category, description, image_url, url } = props.product
            setName(name)
            setBrandId(brand.id)
            setCategoryId(category.id)
            setDescription(description)
            setImageUrl(image_url)
            setUrl(url)
        }
    }, [props.action === "update" ? props.product : null])

    const validate = (): FieldErrors => ({
        name: !name ? "Name is required" : undefined,
        brandId: !brandId ? "Brand is required" : undefined,
        categoryId: !categoryId ? "Category is required" : undefined,
        description: !description ? "Description is required" : undefined,
        imageUrl: !Validation.url(imageUrl) ? "Invalid image URL" : undefined,
        url: !Validation.url(url) ? "Invalid URL" : undefined
    })

    const handleSubmit = () => {
        setFormError("")
        const errors = validate()
        setFieldErrors(errors)
        if (errors.name || errors.brandId || errors.categoryId || errors.description || errors.imageUrl || errors.url) return
        setLoading(true)
        if (props.action === "create") {
            ProductsService.createProduct({
                name,
                brand_id: brandId,
                category_id: categoryId,
                description,
                image_url: imageUrl,
                url
            }).then(body => {
                setLoading(false)
                if (body.success) {
                    clear()
                    addProduct(body.data.product)
                    props.onSuccess()
                } else {
                    setFormError(body.error.message)
                }
            })
        }
        if (props.action === "update") {
            ProductsService.updateProduct(props.product.id, {
                name,
                brand_id: brandId,
                category_id: categoryId,
                description,
                image_url: imageUrl,
                url
            }).then(body => {
                setLoading(false)
                if (body.success) {
                    replaceProduct(body.data.product)
                    props.onSuccess()
                } else {
                    setFormError(body.error.message)
                }
            })
        }
    }

    const clear = () => {
        setName("")
        setBrandId(0)
        setCategoryId(0)
        setDescription("")
        setImageUrl("")
        setUrl("")
    }

    return (
        <Form onSubmit={handleSubmit}>
            <FieldFrame>
                {formError ? <FormError message={formError} /> : null}
                <TextInput label="Name" placeholder="The Product Name" error={fieldErrors.name} value={name} onChange={setName} />
                <BrandPicker value={brandId} onChange={setBrandId} />
                <CategoryPicker value={categoryId} onChange={setCategoryId} />
                <Textarea label="Description" placeholder="Why does this product fit into World of Montague?" error={fieldErrors.description} value={description} onChange={setDescription} />
                <ImagePicker label="Image" error={fieldErrors.imageUrl} value={imageUrl} onChange={setImageUrl} />
                <TextInput label="Link" placeholder="The Homepage Link" error={fieldErrors.url} value={url} onChange={setUrl} />
                <Button disabled={loading} label={props.action === "create" ? "Add Product" : "Update Product"} />
            </FieldFrame>
        </Form>
    )
}