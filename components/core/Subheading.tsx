import { ReactNode } from "react"
import styled from "styled-components"

type SubheadingProps = {
    children: ReactNode
}

export const Subheading = ({ children }: SubheadingProps) => {
    return (
        <H3>
            {children}
        </H3>
    )
}

const H3 = styled.h3`
    font-family: var(--serif);
    font-size: var(--subheading-font-size);
    color: var(--white);
    text-transform: capitalize;
    margin-bottom: var(--small-spacing);
`