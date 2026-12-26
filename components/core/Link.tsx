import styled from "styled-components"
import NextLink from "next/link"
import { Icon } from "@phosphor-icons/react"

type LinkProps = {
    route: string,
    newTab?: boolean,
    label: string,
    Icon?: Icon
}

export const Link = ({ route, newTab = false, label, Icon }: LinkProps) => {
    return (
        <StyledLink
            href={route}
            target={newTab ? "_blank" : undefined}
        >
            {label}
            {Icon ? (
                <Icon />
            ) : null}
        </StyledLink>
    )
}

export const StyledLink = styled(NextLink)`
    display: -webkit-inline-flex;
    display: inline-flex;
    gap: var(--very-small-spacing);

    & > svg {
        width: var(--normal-font-size);
        height: var(--normal-font-size);
        fill: var(--white);
    }
`