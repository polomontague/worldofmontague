import { Product } from "@/types/Product"
import styled from "styled-components"
import { Image } from "@/components/core/Image"

type ProductListProps = {
    products: Product[]
}

export const ProductList = ({ products }: ProductListProps) => {
    return (
        <List>
            {products.map(({ id, image_url }) => (
                <ListItem key={id}>
                    <Image url={image_url} ratio="square" />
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