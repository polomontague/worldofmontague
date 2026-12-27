"use client"
import { Suspense } from "react"
import styled from "styled-components"
import Link from "next/link"
import { ROUTES } from "@/constants/routes"
import { usePathname } from "next/navigation"

type Item = {
    route: string,
    label: string
}

type NavigationItemsProps = {
    pathname?: string
}

const NavigationItems = ({ pathname = "" }: NavigationItemsProps) => {
    const items: Item[] = [
        { route: ROUTES.home, label: "The Edit" },
        { route: ROUTES.browse, label: "Browse" }
    ]
    
    return (
        <Navigation aria-label="Main Navigation">
            <List>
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

const CurrentNavigationItems = () => {
    const pathname = usePathname()

    return (
        <NavigationItems pathname={pathname} />
    )
}

export const MainNavigation = () => {
    return (
        <Suspense fallback={<NavigationItems />}>
            <CurrentNavigationItems />
        </Suspense>
    )
}

const Navigation = styled.nav`
    width: 100%;
`

const List = styled.ul`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    gap: var(--border-width);
    background-color: var(--dark-grey);
    border-top: var(--border-width) solid var(--dark-grey);
    border-bottom: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: 1000px) {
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
    font-size: var(--very-small-font-size);
    color: var(--grey);
`

const Label = styled.span`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
`