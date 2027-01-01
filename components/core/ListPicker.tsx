"use client"
import styled from "styled-components"
import { useState, useEffect } from "react"
import { FieldError } from "./FieldError"

type Option<Value> = {
    value: Value,
    label: string
}

type ListPickerProps<Value> = {
    onSearchChange: (search: string) => Promise<Option<Value>[]>,
    error?: string,
    value: Value | Value[],
    onChange: (value: Value) => void
}

export const ListPicker = <Value extends number | string>({ onSearchChange, error, value, onChange }: ListPickerProps<Value>) => {
    const [search, setSearch] = useState("")
    const [options, setOptions] = useState<Option<Value>[]>([])

    useEffect(() => {
        let stale = false
        onSearchChange(search).then(results => {
            if (!stale) {
                setOptions(results)
            }
        })
        return () => {
            stale = true
        }
    }, [search, onSearchChange])

    return (
        <div>
            <Background>
                <SearchInput placeholder="Search" value={search} onChange={(evt) => setSearch(evt.target.value)} />
                <List>
                    {options.map((option) => (
                        <ListItem key={option.value}>
                            <Option
                                type="button"
                                $selected={Array.isArray(value) ? value.includes(option.value) : option.value === value}
                                onClick={() => onChange(option.value)}
                            >
                                {option.label}
                            </Option>
                        </ListItem>
                    ))}
                </List>
            </Background>
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

const Background = styled.div`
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
    display: -webkit-flex;
    display: flex;
    flex-wrap: wrap;
    gap: var(--small-spacing);
    padding: var(--medium-spacing);
    background-color: var(--black);
`

const ListItem = styled.li`

`

const Option = styled.button<{ $selected: boolean }>`
    display: -webkit-inline-flex;
    display: inline-flex;
    align-items: center;
    height: var(--field-size);
    padding-left: var(--large-spacing);
    padding-right: var(--large-spacing);
    background-color: ${({ $selected }) => $selected ? "var(--white)" : "var(--black)"};
    border-width: var(--border-width);
    border-style: solid;
    border-color: ${({ $selected }) => $selected ? "var(--white)" : "var(--dark-grey)"};
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: ${({ $selected }) => $selected ? "var(--black)" : "var(--white)"};
`