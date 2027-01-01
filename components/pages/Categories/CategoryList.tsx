import styled from "styled-components"
import { Category } from "@/types/Category"

type CategoryListProps = {
    categories: Category[],
    onRequestEdit: (category: Category) => void
}

export const CategoryList = ({ categories, onRequestEdit }: CategoryListProps) => {
    return (
        <List>
            {categories.map((category) => (
                <ListItem key={category.id}>
                    {category.name}<br />
                    Parent ID: #{category.parent_id}<br />
                    <button onClick={() => onRequestEdit(category)}>Edit</button>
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