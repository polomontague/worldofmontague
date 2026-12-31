import { Product } from "@/types/Product"
import styled from "styled-components"
import { Image } from "@/components/core/Image"

type ProductListProps = {
    products: Product[],
    onRequestEdit: (product: Product) => void
}

export const ProductList = ({ products, onRequestEdit }: ProductListProps) => {
    return (
        <List>
            {products.map((product) => (
                <ListItem key={product.id}>
                    <Image url={product.image_url} ratio="square" />
                    <button onClick={() => onRequestEdit(product)}>Edit</button>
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