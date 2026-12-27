import { ReactNode } from "react"
import styled from "styled-components"

type HeadingProps = {
    children: ReactNode
}

export const Heading = ({ children }: HeadingProps) => {
    return (
        <H2>
            {children}
        </H2>
    )
}

const H2 = styled.h2`
    font-family: var(--serif);
    font-size: var(--heading-font-size);
    color: var(--white);
    text-transform: capitalize;
`