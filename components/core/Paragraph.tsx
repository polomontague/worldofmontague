import { ReactNode } from "react"
import styled from "styled-components"

type ParagraphProps = {
    noSpacing?: boolean,
    children: ReactNode
}

export const Paragraph = ({ noSpacing = false, children }: ParagraphProps) => {
    return (
        <StyledParagraph $spacing={!noSpacing}>
            {children}
        </StyledParagraph>
    )
}

export const StyledParagraph = styled.p<{ $spacing: boolean }>`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--light-grey);
    line-height: var(--large-line-height);
    margin-bottom: ${({ $spacing }) => $spacing ? "var(--medium-spacing)" : "0"};
`