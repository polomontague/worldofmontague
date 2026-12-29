import styled from "styled-components"
import { Collection } from "@/types/Collection"
import { Image } from "@/components/core/Image"

type CollectionListProps = {
    collections: Collection[]
}

export const CollectionList = ({ collections }: CollectionListProps) => {
    return (
        <List>
            {collections.map(({ id, image_url }) => (
                <ListItem key={id}>
                    <Image url={image_url ?? ""} ratio="square" />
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