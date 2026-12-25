import { ReactNode } from "react"
import styled from "styled-components"
import { MainNavigation } from "./MainNavigation"
import { Logo } from "./Logo"
import { AuthButton } from "./AuthButton"

type NavigationFrameProps = {
    children: ReactNode
}

export const NavigationFrame = ({ children }: NavigationFrameProps) => {
    return (
        <Frame>
            <Sidebar>
                <Header>
                    <ContainerLogo>
                        <ContainerLogoPosition>
                            <Logo />
                        </ContainerLogoPosition>
                    </ContainerLogo>
                    <AuthButton />
                </Header>
                <NavigationContainer>
                    <MainNavigation />
                </NavigationContainer>
            </Sidebar>
            <Content>
                <Page>
                    {children}
                </Page>
            </Content>
        </Frame>
    )
}

const Frame = styled.div`
    padding-left: var(--sidebar-width);

    @media screen and (max-width: 1000px) {
        padding: 0;
    }
`

const Sidebar = styled.aside`
    display: -webkit-flex;
    display: flex;
    width: var(--sidebar-width);
    position: fixed;
    left: 0;
    top: 0;
    bottom: 0;
    background-color: var(--black);
    border-right: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: 1000px) {
        display: block;
        width: 0;
        position: static;
        border: none;
    }
`

const Header = styled.header`
    display: -webkit-flex;
    display: flex;
    flex-direction: column;
    gap: var(--border-width);
    width: var(--header-height);
    height: 100%;
    background-color: var(--dark-grey);
    border-right: var(--border-width) solid var(--dark-grey);

    @media screen and (max-width: 1000px) {
        flex-direction: row;
        width: 100%;
        height: var(--header-height);
        position: fixed;
        left: 0;
        top: 0;
        right: 0;
        border-right: none;
        border-bottom: var(--border-width) solid var(--dark-grey);
    }
`

const ContainerLogo = styled.header`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    flex: 1;
    background-color: var(--black);
`

const ContainerLogoPosition = styled.div`
    transform: rotate(-90deg);
    white-space: nowrap;

    @media screen and (max-width: 1000px) {
        transform: none;
    }
`

const NavigationContainer = styled.div`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    flex: 1;

    @media screen and (max-width: 1000px) {
        position: fixed;
        left: 0;
        right: 0;
        bottom: 0;
        background-color: var(--black);
    }
`

const Content = styled.div`
    width: 100%;

    @media screen and (max-width: 1000px) {
        padding-top: var(--header-height);
        padding-bottom: var(--main-navigation-button-height);
    }
`

const Page = styled.main`
    padding: var(--large-spacing);
`