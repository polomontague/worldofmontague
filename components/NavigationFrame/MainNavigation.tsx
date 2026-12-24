"use client"
import styled from "styled-components"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"
import { usePathname } from "next/navigation"

type MainNavigationProps = {
    breakpoint: number
}

type Item = {
    route: string,
    label: string
}

export const MainNavigation = ({ breakpoint }: MainNavigationProps) => {
    const pathname = usePathname()
    const items: Item[] = [
        { route: ROUTES.home, label: "The Edit" },
        { route: ROUTES.browse, label: "Browse" }
    ]
    
    return (
        <Navigation aria-label="Main Navigation">
            <List $breakpoint={breakpoint}>
                {items.map(({ route, label }, i) => (
                    <ListItem key={route}>
                        <Button
                            href={route}
                            $selected={route === "/" ? route === pathname : pathname.startsWith(route)}
                        >
                            <Number>0{i + 1}</Number>
                            <Label>{label}</Label>
                        </Button>
                    </ListItem>
                ))}
            </List>
        </Navigation>
    )
}

const Navigation = styled.nav`
    width: 100%;
`

const List = styled.ul<{ $breakpoint: number}>`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    gap: var(--border-width);
    background-color: var(--dark-grey);
    border-top: var(--border-width) solid var(--dark-grey);
    border-bottom: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        flex-direction: row;
    }
`

const ListItem = styled.li`
    flex: 1;
`

const Button = styled(Link)<{ $selected: boolean }>`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    gap: var(--small-spacing);
    width: 100%;
    height: var(--main-navigation-button-height);
    background-color: ${({ $selected }) => $selected ? "var(--very-dark-grey)" : "var(--black)"};
`

const Number = styled.span`
    font-family: var(--sans-serif);
    font-size: var(--small-font-size);
    color: var(--grey);
`

const Label = styled.span`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
`