import Link from "next/link"
import styled from "styled-components"

type LinkButtonProps = {
    route: string,
    label: string
}

export const LinkButton = ({ route, label }: LinkButtonProps) => {
    return (
        <Button href={route}>
            {label}
        </Button>
    )
}

const Button = styled(Link)`
    display: -webkit-inline-flex;
    display: inline-flex;
    align-items: center;
    height: var(--field-size);
    padding-left: var(--large-spacing);
    padding-right: var(--large-spacing);
    background-color: var(--white);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--black);
    text-transform: capitalize;
`