import { Collection } from "@/types/Collection"
import styled from "styled-components"
import { CollectionList } from "./CollectionList"

type OlderCollectionsProps = {
    collections: Collection[]
}

export const OlderCollections = ({ collections }: OlderCollectionsProps) => {
    return (
        <div>
            <Divider />
            <CollectionList collections={collections} />
        </div>
    )
}

const Divider = styled.div`
    width: 100%;
    margin-top: var(--large-spacing);
    margin-bottom: var(--medium-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);
`