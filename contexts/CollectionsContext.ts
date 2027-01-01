"use client"
import { createContext } from "react"
import { Collection } from "@/types/Collection"

export const CollectionsContext = createContext<{
    collections: Collection[],
    addCollection: (collection: Collection) => void,
    replaceCollection: (collection: Collection) => void
}>({
    collections: [],
    addCollection: () => {},
    replaceCollection: () => {}
})