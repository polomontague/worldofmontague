import styled from "styled-components"
import { Collection } from "@/types/Collection"
import { Image } from "@/components/core/Image"

type CollectionListProps = {
    collections: Collection[],
    onRequestEdit: (collection: Collection) => void
}

export const CollectionList = ({ collections, onRequestEdit }: CollectionListProps) => {
    return (
        <List>
            {collections.map((collection) => (
                <ListItem key={collection.id}>
                    <Image url={collection.image_url ?? ""} ratio="square" />
                    {collection.name}<br />
                    <button onClick={() => onRequestEdit(collection)}>Edit</button>
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    gap: var(--medium-spacing);
`

const ListItem = styled.li`
    
`