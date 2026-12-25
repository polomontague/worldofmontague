import { ReactNode } from "react"
import styled from "styled-components"

type ParagraphProps = {
    children: ReactNode
}

export const Paragraph = ({ children }: ParagraphProps) => {
    return (
        <StyledParagraph>
            {children}
        </StyledParagraph>
    )
}

export const StyledParagraph = styled.p`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--light-grey);
    line-height: var(--large-line-height);
`