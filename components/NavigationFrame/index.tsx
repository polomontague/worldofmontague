import { ReactNode } from "react"
import styled from "styled-components"
import { MainNavigation } from "./MainNavigation"
import { Logo } from "./Logo"

type NavigationFrameProps = {
    children: ReactNode
}

const BREAKPOINT = 1000

export const NavigationFrame = ({ children }: NavigationFrameProps) => {
    return (
        <Frame $breakpoint={BREAKPOINT}>
            <Sidebar $breakpoint={BREAKPOINT}>
                <ContainerLogo $breakpoint={BREAKPOINT}>
                    <ContainerLogoPosition $breakpoint={BREAKPOINT}>
                        <Logo />
                    </ContainerLogoPosition>
                </ContainerLogo>
                <NavigationContainer $breakpoint={BREAKPOINT}>
                    <MainNavigation breakpoint={BREAKPOINT} />
                </NavigationContainer>
            </Sidebar>
            <Content $breakpoint={BREAKPOINT}>
                {children}
            </Content>
        </Frame>
    )
}

const Frame = styled.div<{ $breakpoint: number }>`
    padding-left: var(--sidebar-width);

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        padding: 0;
    }
`

const Sidebar = styled.aside<{ $breakpoint: number }>`
    display: -webkit-flex;
    display: flex;
    width: var(--sidebar-width);
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    background-color: var(--black);
    border-right: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        display: block;
        width: 0;
        position: static;
        border: none;
    }
`

const ContainerLogo = styled.header<{ $breakpoint: number}>`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    width: var(--header-height);
    height: 100%;
    border-right: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        width: 100%;
        height: var(--header-height);
        position: fixed;
        left: 0;
        top: 0;
        right: 0;
        background-color: var(--black);
        border-right: none;
        border-bottom: var(--border-width) solid var(--dark-grey);
    }
`

const ContainerLogoPosition = styled.div<{ $breakpoint: number}>`
    transform: rotate(-90deg);
    white-space: nowrap;

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        transform: none;
    }
`

const NavigationContainer = styled.div<{ $breakpoint: number }>`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    flex: 1;

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: var(--black);
    }
`

const Content = styled.div<{ $breakpoint: number }>`
    width: 100%;

    @media screen and (max-width: ${({ $breakpoint }) => $breakpoint}px) {
        padding-top: var(--header-height);
        padding-bottom: var(--main-navigation-button-height);
    }
`