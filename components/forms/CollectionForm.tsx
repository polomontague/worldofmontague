"use client"
import { useContext, useEffect, useState } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { Textarea } from "../core/Textarea"
import { FormError } from "../core/FormError"
import { Spinner } from "../core/Spinner"
import { CollectionProductsPicker } from "../CollectionProductsPicker"
import { CollectionsService } from "@/services/collections"
import { CollectionsContext } from "@/contexts/CollectionsContext"
import { PAGINATION } from "@/constants/pagination"
import { Collection } from "@/types/Collection"
import { CollectionProduct } from "@/types/CollectionProduct"
import { ResponseBody } from "@/types/ResponseBody"

type Create = {
    action: "create",
    onSuccess: () => void
}

type Update = {
    action: "update",
    collection: Collection,
    onSuccess: () => void
}

type CollectionFormProps = Create | Update

type Values = {
    name: string,
    description: string,
    products: CollectionProduct[]
}

export const CollectionForm = (props: CollectionFormProps) => {
    const { addCollection, replaceCollection } = useContext(CollectionsContext)
    const updating = props.action === "update"
    const initialId = updating ? props.collection.id : undefined
    const [savedId, setSavedId] = useState(initialId)
    const [initialProducts, setInitialProducts] = useState<CollectionProduct[] | undefined>(updating ? undefined : [])
    const [loadError, setLoadError] = useState("")

    useEffect(() => {
        if (!initialId) return
        CollectionsService.getCollectionProducts(initialId, { results: PAGINATION.results.max }).then(body => {
            if (body.success) {
                setInitialProducts(body.data.products)
            } else {
                setLoadError(body.error.message)
            }
        })
    }, [initialId])

    const handleSubmit = async ({ name, description, products }: Values): Promise<ResponseBody<{ collection: Collection }>> => {
        const data = { name, description }
        const body = savedId ? await CollectionsService.updateCollection(savedId, data) : await CollectionsService.createCollection(data)
        if (!body.success) return body
        const { collection } = body.data
        if (savedId) {
            replaceCollection(collection)
        } else {
            addCollection(collection)
            setSavedId(collection.id)
        }
        const productsBody = await CollectionsService.saveCollectionProducts(collection.id, products)
        if (productsBody.success) return productsBody
        const { fields, ...error } = productsBody.error
        return {
            ...productsBody,
            error: {
                ...error,
                fields: fields?.description ? { products: fields.description } : undefined
            }
        }
    }

    if (loadError) return <FormError message={loadError} />
    if (!initialProducts) return <Spinner />

    return (
        <Form
            initialValues={{
                name: updating ? props.collection.name : "",
                description: updating ? props.collection.description : "",
                products: initialProducts
            }}
            submitLabel={updating ? "Update Edit" : "Add Edit"}
            validate={({ name, description, products }) => ({
                name: !name ? "Name is required" : undefined,
                description: !description ? "Description is required" : undefined,
                products: products.some((selected) => !selected.description.trim()) ? "Every product needs a description" : undefined
            })}
            onSubmit={handleSubmit}
            onSuccess={({ collection }) => {
                replaceCollection(collection)
                props.onSuccess()
            }}
        >
            {(field) => (
                <>
                    <TextInput label="Name" placeholder="The Edit Name" {...field("name")} />
                    <Textarea label="Description" placeholder="What is this edit about?" {...field("description")} />
                    <CollectionProductsPicker {...field("products")} />
                </>
            )}
        </Form>
    )
}