"use client"
import { useState, useEffect } from "react"
import { CollectionsService } from "@/services/collections"
import { Collection } from "@/types/Collection"
import { NewestCollection } from "./NewestCollection"
import { OlderCollections } from "./OlderCollections"
import styled from "styled-components"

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
            {collections.length > 1 ? (
                <OlderCollectionsContainer>
                    <OlderCollections collections={collections.slice(1, collections.length)} />
                </OlderCollectionsContainer>
            ) : null}
        </div>
    )
}

const OlderCollectionsContainer = styled.div`
    margin-bottom: var(--large-spacing);
`