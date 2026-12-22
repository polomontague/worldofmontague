import { Brand } from "@/types/Brand"
import styled from "styled-components"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"

type BrandListProps = {
    brands: Brand[]
}

export const BrandList = ({ brands }: BrandListProps) => {
    return (
        <List>
            {brands.map(({ id, slug, name, url }) => (
                <ListItem key={id}>
                    <Link
                        href={ROUTES.brand(slug)}
                    >
                        {name}
                    </Link>
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    
`

const ListItem = styled.li`
    
`