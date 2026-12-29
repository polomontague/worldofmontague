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

    return (
        <CollectionsContext.Provider
            value={{
                collections,
                setCollections
            }}
        >
            {children}
        </CollectionsContext.Provider>
    )
}