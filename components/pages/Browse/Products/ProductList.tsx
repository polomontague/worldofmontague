import styled from "styled-components"
import { Product } from "@/types/Product"
import { Image } from "@/components/core/Image"
import { Subheading } from "@/components/core/Subheading"
import { Paragraph } from "@/components/core/Paragraph"
import { Link } from "@/components/core/Link"
import { ArrowUpRightIcon } from "@phosphor-icons/react"
import { Eyebrow } from "@/components/core/Eyebrow"

type ProductListProps = {
    products: Product[]
}

export const ProductList = ({ products }: ProductListProps) => {
    return (
        <List>
            {products.map(({ id, name, brand, category, description, image_url, url }) => (
                <ListItem key={id}>
                    <ImageContainer>
                        <Image url={image_url} ratio="square" />
                    </ImageContainer>
                    <Eyebrow label={category.name} />
                    <Subheading>{name}</Subheading>
                    <Paragraph>{description}</Paragraph>
                    <Link route={url} newTab label="View at retailer" Icon={ArrowUpRightIcon} />
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--medium-spacing);
`

const ListItem = styled.li`
    
`

const ImageContainer = styled.div`
    margin-bottom: var(--medium-spacing);
`