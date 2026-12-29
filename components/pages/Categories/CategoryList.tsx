import styled from "styled-components"
import { Category } from "@/types/Category"

type CategoryListProps = {
    categories: Category[]
}

export const CategoryList = ({ categories }: CategoryListProps) => {
    return (
        <List>
            {categories.map(({ id, name, parent_id }) => (
                <ListItem key={id}>
                    {name}<br />
                    Parent ID: #{parent_id}
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    
`

const ListItem = styled.li`
    
`