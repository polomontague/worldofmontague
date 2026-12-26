import styled from "styled-components"
import { Collection } from "@/types/Collection"
import { Image } from "@/components/core/Image"
import { Eyebrow } from "@/components/core/Eyebrow"
import { Title } from "@/components/core/Title"
import { Paragraph } from "@/components/core/Paragraph"
import { LinkButton } from "@/components/core/LinkButton"
import { ROUTES } from "@/constants/routes"

type NewestCollectionProps = {
    collection: Collection
}

export const NewestCollection = ({ collection: {
    id,
    slug,
    name,
    description,
    image_url
} }: NewestCollectionProps) => {
    return (
        <Background>
            <Image url={image_url ?? ""} ratio="square" />
            <ContainerInfo>
                <div>
                    <Eyebrow label="01 / The Summer Issue" />
                    <Title label={name} />
                    <Paragraph>{description}</Paragraph>
                    <LinkButton route={ROUTES.edit(slug)} label="Explore The Edit &rarr;" />
                </div>
            </ContainerInfo>
        </Background>
    )
}

const Background = styled.section`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--large-spacing);
`

const ContainerInfo = styled.div`
    display: -webkit-flex;
    display: flex;
    align-items: center;
`