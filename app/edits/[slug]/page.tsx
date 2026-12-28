import { Collection } from "@/components/pages/Collection"
import { notFound } from "next/navigation"
import { io } from "next/cache"
import { Utilities } from "@/lib/Utilities"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"

export default async function CollectionPage({ params }: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params
    const collectionId = Utilities.getIdFromSlug(slug)
    await io()
    const collection = await CollectionsDAO.getCollectionById(collectionId)
    const products = await CollectionProductsDAO.getCollectionProducts({ collection_id: collectionId })
    
    if (!collection) return notFound()

    return (
        <Collection collection={collection} products={products} />
    )
}