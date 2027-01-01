"use client"
import { CollectionsContext } from "@/contexts/CollectionsContext"
import { Collection } from "@/types/Collection"
import { ReactNode, useState, useEffect } from "react"
import { CollectionsService } from "@/services/collections"

type ProductsProviderProps = {
    children: ReactNode
}

export const CollectionsProvider = ({ children }: ProductsProviderProps) => {
    const [collections, setCollections] = useState<Collection[]>([])

    useEffect(() => {
        CollectionsService.getCollections({}).then(body => {
            if (body.success) {
                setCollections(body.data.collections)
            }
        })
    }, [])

    const addCollection = (collection: Collection) => {
        setCollections(current => [ ...current, collection ])
    }

    const replaceCollection = (collection: Collection) => {
        setCollections(current => current.map(existing => existing.id === collection.id ? collection : existing))
    }

    return (
        <CollectionsContext.Provider
            value={{
                collections,
                addCollection,
                replaceCollection
            }}
        >
            {children}
        </CollectionsContext.Provider>
    )
}