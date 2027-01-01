"use client"
import { CollectionsContext } from "@/contexts/CollectionsContext"
import { useContext, useState } from "react"
import { CollectionList } from "./CollectionList"
import { Modal } from "@/components/core/Modal"
import { CollectionForm } from "@/components/forms/CollectionForm"
import { Collection } from "@/types/Collection"

export const Collections = () => {
    const { collections } = useContext(CollectionsContext)
    const [addModalOpen, setAddModalOpen] = useState(false)
    const [currentCollection, setCurrentCollection] = useState<Collection | undefined>(undefined)
    const [editModalOpen, setEditModalOpen] = useState(false)

    const handleRequestEdit = (collection: Collection) => {
        setCurrentCollection(collection)
        setEditModalOpen(true)
    }

    return (
        <div>
            <button onClick={() => setAddModalOpen(true)}>Add Edit</button>
            <CollectionList
                collections={collections}
                onRequestEdit={handleRequestEdit}
            />
            <Modal heading="Add Edit" open={addModalOpen} onRequestClose={() => setAddModalOpen(false)}>
                <CollectionForm
                    action="create"
                    onSuccess={() => setAddModalOpen(false)}
                />
            </Modal>
            {currentCollection ? (
                <Modal heading="Update Edit" open={editModalOpen} onRequestClose={() => setEditModalOpen(false)}>
                    <CollectionForm
                        action="update"
                        collection={currentCollection}
                        onSuccess={() => setEditModalOpen(false)}
                    />
                </Modal>
            ) : null}
        </div>
    )
}