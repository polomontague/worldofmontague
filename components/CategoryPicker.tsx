"use client"
import styled from "styled-components"
import { useState, useEffect } from "react"
import { FieldError } from "./core/FieldError"
import { CategoriesService } from "@/services/categories"
import { Category } from "@/types/Category"

type CategoryPickerProps = {
    error?: string,
    value: number,
    onChange: (value: number) => void
}

export const CategoryPicker = ({ error, value, onChange }: CategoryPickerProps) => {
    const [search, setSearch] = useState("")
    const [categories, setCategories] = useState<Category[]>([])

    useEffect(() => {
        CategoriesService.getCategories({ search }).then(body => {
            if (body.success) {
                setCategories(body.data.categories)
            }
        })
    }, [search])
    
    return (
        <div>
            <Background>
                <SearchInput placeholder="Search" value={search} onChange={(evt) => setSearch(evt.target.value)} />
                <List>
                    {categories.map(({ id, name }) => (
                        <ListItem key={id}>
                            <Option
                                type="button"
                                $selected={id === value}
                                onClick={() => onChange(id)}
                            >
                                {name}
                            </Option>
                        </ListItem>
                    ))}
                </List>
            </Background>
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

export const Background = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    gap: var(--border-width);
    width: 100%;
    background-color: var(--dark-grey);
    border: var(--border-width) solid var(--dark-grey);
`

const SearchInput = styled.input`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    width: 100%;
    height: var(--field-size);
    padding-left: var(--medium-spacing);
    padding-right: var(--medium-spacing);
    background-color: var(--black);
`

const List = styled.ul`
    padding: var(--medium-spacing);
    background-color: var(--black);
`

const ListItem = styled.li`

`

const Option = styled.button<{ $selected: boolean }>`
    background-color: ${({ $selected }) => $selected ? "var(--red)" : "transparent"};
`