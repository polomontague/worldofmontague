"use client"
import { CollectionsContext } from "@/contexts/CollectionsContext"
import { useContext } from "react"
import { CollectionList } from "./CollectionList"

export const Collections = () => {
    const { collections } = useContext(CollectionsContext)

    return (
        <div>
            <CollectionList collections={collections} />
        </div>
    )
}