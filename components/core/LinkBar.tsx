"use client"
import styled from "styled-components"
import Link from "next/link"
import { usePathname } from "next/navigation"

export type LinkBarOption = {
    route: string,
    label: string
}

type LinkBarProps = {
    options: LinkBarOption[]
}

export const LinkBar = ({ options }: LinkBarProps) => {
    const pathname = usePathname()

    return (
        <List>
            {options.map(({ route, label }) => (
                <ListItem key={route}>
                    <Option
                        href={route}
                        $selected={pathname.startsWith(route)}
                    >
                        {label}
                    </Option>
                </ListItem>
            ))}
        </List>
    )
}

const List = styled.ul`
    display: -webkit-flex;
    display: flex;
    gap: var(--border-width);
    width: 100%;
    height: var(--field-size);
    background-color: var(--dark-grey);
    border: var(--border-width) solid var(--dark-grey);
`

const ListItem = styled.li`
    flex: 1;
`

const Option = styled(Link)<{ $selected: boolean }>`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: ${({ $selected }) => $selected ? "var(--very-dark-grey)" : "var(--black)"};
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);
`