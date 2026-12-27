import { Product } from "@/types/Product"
import styled from "styled-components"
import { Image } from "@/components/core/Image"
import { Eyebrow } from "@/components/core/Eyebrow"
import { Link } from "@/components/core/Link"
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr"
import { MinorHeading } from "@/components/core/MinorHeading"
import { MicroCopy } from "@/components/core/MicroCopy"

type ProductListProps = {
    products: Product[]
}

export const ProductList = ({ products }: ProductListProps) => {
    return (
        <List>
            {products.map(({ id, slug, name, description, image_url, url }, i) => (
                <ListItem key={id}>
                    <Image url={image_url} ratio="square" />
                    <Info>
                        <Eyebrow label={`Pick ${(i + 1).toString().padStart(2, "0")}`} />
                        <MinorHeading>{name}</MinorHeading>
                        <MicroCopy>{description}</MicroCopy>
                        <Link route={url} newTab label="View at retailer" Icon={ArrowUpRightIcon} />
                    </Info>
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: var(--large-spacing);
`

const ListItem = styled.li`
    display: grid;
    grid-template-columns: 3fr 4fr;
    gap: var(--medium-spacing);
    align-items: center;
`

const Info = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    justify-content: center;
`