import { ReactNode } from "react"
import styled from "styled-components"

type MinorHeadingProps = {
    noSpacing?: boolean,
    children: ReactNode
}
export const MinorHeading = ({ noSpacing = false, children }: MinorHeadingProps) => {
    return (
        <H4 $spacing={!noSpacing}>
            {children}
        </H4>
    )
}

const H4 = styled.h4<{ $spacing: boolean }>`
    font-family: var(--serif);
    font-size: var(--minor-heading-font-size);
    color: var(--white);
    margin-bottom: ${({ $spacing }) => $spacing ? "var(--small-spacing)" : "0"};
`