import { ReactNode } from "react"
import styled from "styled-components"

type FieldFrameProps = {
    children: ReactNode
}

export const FieldFrame = ({ children }: FieldFrameProps) => {
    return (
        <Frame>
            {children}
        </Frame>
    )
}

const Frame = styled.div`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    gap: var(--medium-spacing);
`