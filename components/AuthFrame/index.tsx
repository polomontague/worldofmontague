import { ReactNode } from "react"
import styled from "styled-components"
import { Logo } from "./Logo"
import { FieldFrame } from "../core/FieldFrame"
import { LinkBar, LinkBarOption } from "../core/LinkBar"

type AuthFrameProps = {
    options: LinkBarOption[],
    children: ReactNode
}

export const AuthFrame = ({ options, children }: AuthFrameProps) => {
    return (
        <Frame>
            <Container>
                <Logo />
                <FieldFrame>
                    <LinkBar options={options} />
                    {children}
                </FieldFrame>
            </Container>
        </Frame>
    )
}

const Frame = styled.div`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    min-height: 100dvh;

    @media screen and (max-width: 1000px) {
        min-height: calc(100dvh - var(--header-height) - var(--main-navigation-button-height));
    }
`

const Container = styled.div`
    width: 100%;
    max-width: 448px;
`