import { Collection } from "@/types/Collection"
import styled from "styled-components"
import { Image } from "@/components/core/Image"
import { Subheading } from "@/components/core/Subheading"
import { Eyebrow } from "@/components/core/Eyebrow"
import { Paragraph } from "@/components/core/Paragraph"
import { ArrowRightIcon } from "@phosphor-icons/react"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"

type CollectionListProps = {
    collections: Collection[]
}

export const CollectionList = ({ collections }: CollectionListProps) => {
    return (
        <List>
            {collections.map(({ id, slug, name, description, image_url }, i) => (
                <ListItem key={id}>
                    <ImageContainer>
                        <Image url={image_url ?? ""} ratio="square" />
                    </ImageContainer>
                    <InfoContainer>
                        <Eyebrow label={`${i + 2} / Summer`} />
                        <Subheading>{name}</Subheading>
                        <Paragraph noSpacing>{description}</Paragraph>
                    </InfoContainer>
                    <Link href={ROUTES.edit(slug)}>
                        <Arrow />
                    </Link>
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    
`

const ListItem = styled.li`
    display: -webkit-flex;
    display: flex;
    gap: var(--medium-spacing);
    align-items: center;
    padding-top: var(--medium-spacing);
    padding-bottom: var(--medium-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);

    &:first-child {
        padding-top: 0;
    }
`

const ImageContainer = styled.div`
    width: 150px;
`

const InfoContainer = styled.div`
    flex: 1;
`

const Arrow = styled(ArrowRightIcon)`
    width: 20px;
    height: 20px;
    fill: var(--white);
`