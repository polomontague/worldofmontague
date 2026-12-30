import styled from "styled-components"
import { Brand } from "@/types/Brand"

type BrandListProps = {
    brands: Brand[],
    onRequestEdit: (brand: Brand) => void
}

export const BrandList = ({ brands, onRequestEdit }: BrandListProps) => {
    return (
        <List>
            {brands.map(brand => (
                <ListItem key={brand.id}>
                    {brand.name}<br />
                    <button onClick={() => onRequestEdit(brand)}>Edit</button>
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