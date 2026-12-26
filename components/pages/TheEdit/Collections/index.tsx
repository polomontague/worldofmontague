"use client"
import { useState, useEffect } from "react"
import { CollectionsService } from "@/services/collections"
import { Collection } from "@/types/Collection"
import { NewestCollection } from "./NewestCollection"

export const Collections = () => {
    const [collections, setCollections] = useState<Collection[]>([])

    useEffect(() => {
        CollectionsService.getCollections({ results: 11 }).then(body => {
            if (body.success) {
                setCollections(body.data.collections)
            }
        })
    }, [])

    return (
        <div>
            {collections.length ? (
                <NewestCollection collection={collections[0]} />
            ) : null}
        </div>
    )
}