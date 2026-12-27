import { ReactNode } from "react"
import styled from "styled-components"

type MicroCopyProps = {
    noSpacing?: boolean,
    children: ReactNode
}

export const MicroCopy = ({ noSpacing = false, children }: MicroCopyProps) => {
    return (
        <P $spacing={!noSpacing}>
            {children}
        </P>
    )
}

const P = styled.p<{ $spacing: boolean }>`
    font-family: var(--sans-serif);
    font-size: var(--small-font-size);
    color: var(--light-grey);
    line-height: var(--large-line-height);
    margin-bottom: ${({ $spacing }) => $spacing ? "var(--medium-spacing)" : "0"};
`