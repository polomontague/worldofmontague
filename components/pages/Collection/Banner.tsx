import { Image } from "@/components/core/Image"
import { Collection } from "@/types/Collection"
import styled from "styled-components"
import { Eyebrow } from "@/components/core/Eyebrow"
import { Title } from "@/components/core/Title"
import { Paragraph } from "@/components/core/Paragraph"

type BannerProps = {
    collection: Collection
}

export const Banner = ({ collection: {
    name,
    description,
    image_url
} }: BannerProps) => {
    return (
        <Background>
            <Info>
                <Eyebrow label="The Montague Edits / 01" />
                <Title label={name} />
                <Paragraph noSpacing>{description}</Paragraph>
            </Info>
            <Image url={image_url ?? ""} ratio="landscape" />
        </Background>
    )
}

const Background = styled.section`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--large-spacing);
    padding-bottom: var(--large-spacing);
    margin-bottom: var(--small-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);
`

const Info = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    justify-content: center;
`