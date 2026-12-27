import { ReactNode } from "react"
import styled from "styled-components"

type SubheadingProps = {
    noSpacing?: boolean,
    children: ReactNode
}

export const Subheading = ({ noSpacing = false, children }: SubheadingProps) => {
    return (
        <H3 $spacing={!noSpacing}>
            {children}
        </H3>
    )
}

const H3 = styled.h3<{ $spacing: boolean }>`
    font-family: var(--serif);
    font-size: var(--subheading-font-size);
    color: var(--white);
    text-transform: capitalize;
    margin-bottom: ${({ $spacing }) => $spacing ? "var(--small-spacing)" : "0"};
`