"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { Validation } from "@/lib/Validation"
import { ProductsService } from "@/services/products"
import { ProductsContext } from "@/contexts/ProductsContext"
import { Product } from "@/types/Product"
import { Textarea } from "../core/Textarea"
import { ImagePicker } from "../core/ImagePicker"
import { BrandPicker } from "../BrandPicker"
import { CategoryPicker } from "../CategoryPicker"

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
    const { addProduct, replaceProduct } = useContext(ProductsContext)
    const updating = props.action === "update"

    return (
        <Form
            initialValues={{
                name: updating ? props.product.name : "",
                brand_id: updating ? props.product.brand.id : 0,
                category_id: updating ? props.product.category.id : 0,
                description: updating ? props.product.description : "",
                image_url: updating ? props.product.image_url : "",
                url: updating ? props.product.url : ""
            }}
            submitLabel={updating ? "Update Product" : "Add Product"}
            validate={({ name, brand_id, category_id, description, image_url, url }) => ({
                name: !name ? "Name is required" : undefined,
                brand_id: !brand_id ? "Brand is required" : undefined,
                category_id: !category_id ? "Category is required" : undefined,
                description: !description ? "Description is required" : undefined,
                image_url: !Validation.url(image_url) ? "Invalid image URL" : undefined,
                url: !Validation.url(url) ? "Invalid URL" : undefined
            })}
            onSubmit={(values) => updating ? ProductsService.updateProduct(props.product.id, values) : ProductsService.createProduct(values)}
            onSuccess={({ product }) => {
                if (updating) {
                    replaceProduct(product)
                } else {
                    addProduct(product)
                }
                props.onSuccess()
            }}
        >
            {(field) => (
                <>
                    <TextInput label="Name" placeholder="The Product Name" {...field("name")} />
                    <BrandPicker {...field("brand_id")} />
                    <CategoryPicker {...field("category_id")} />
                    <Textarea label="Description" placeholder="Why does this product fit into World of Montague?" {...field("description")} />
                    <ImagePicker label="Image" {...field("image_url")} />
                    <TextInput label="Link" placeholder="The Homepage Link" {...field("url")} />
                </>
            )}
        </Form>
    )
}