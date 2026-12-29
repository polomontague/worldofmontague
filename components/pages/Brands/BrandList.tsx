import styled from "styled-components"
import { Brand } from "@/types/Brand"

type BrandListProps = {
    brands: Brand[]
}

export const BrandList = ({ brands }: BrandListProps) => {
    return (
        <List>
            {brands.map(({ id, name }) => (
                <ListItem key={id}>
                    {name}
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