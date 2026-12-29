"use client"
import { createContext, Dispatch, SetStateAction } from "react"
import { Collection } from "@/types/Collection"

export const CollectionsContext = createContext<{
    collections: Collection[],
    setCollections: Dispatch<SetStateAction<Collection[]>>
}>({
    collections: [],
    setCollections: () => {}
})