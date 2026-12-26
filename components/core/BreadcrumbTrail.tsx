import styled from "styled-components"
import NextLink from "next/link"
import { Fragment } from "react"

export type Crumb = {
    route?: string,
    label: string
}

type BreadcrumbTrailProps = {
    crumbs: Crumb[]
}

export const BreadcrumbTrail = ({ crumbs }: BreadcrumbTrailProps) => {
    return (
        <Background>
            {crumbs.map(({ route, label }, i) => (
                <Fragment key={label}>
                    {route ? (
                        <Link href={route}>
                            {label}
                        </Link>
                    ) : (
                        <Label>{label}</Label>
                    )}
                    {i < crumbs.length - 1 ? (
                        <Label>/</Label>
                    ) : null}
                </Fragment>
            ))}
        </Background>
    )
}

const Background = styled.div`
    display: -webkit-flex;
    display: flex;
    gap: var(--small-spacing);
    margin-bottom: var(--small-spacing);
`

const Link = styled(NextLink)`
    font-family: var(--sans-serif);
    font-size: var(--small-font-size);
    color: var(--grey);
    text-transform: uppercase;
`

const Label = styled.span`
    font-family: var(--sans-serif);
    font-size: var(--small-font-size);
    color: var(--grey);
    text-transform: uppercase;
`