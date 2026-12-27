import styled from "styled-components"
import { Logo } from "./Logo"

export const PageFooter = () => {
    return (
        <Footer>
            <NameContainer>
                <Name>
                    <Primary>World</Primary>
                    <Secondary> of </Secondary>
                    <Primary>Montague</Primary>
                </Name>
            </NameContainer>
            <Logo />
        </Footer>
    )
}

const Footer = styled.footer`
    display: -webkit-flex;
    display: flex;
    gap: var(--medium-spacing);
    width: 100%;
    padding-top: var(--medium-spacing);
    margin-top: var(--large-spacing);
    border-top: var(--border-width) solid var(--dark-grey);
`

const NameContainer = styled.div`
    display: -webkit-flex;
    display: flex;
    align-items: flex-end;
    flex: 1;
`

const Name = styled.h4`
    
`

const Primary = styled.span`
    font-family: var(--serif);
    font-size: var(--normal-font-size);
    color: var(--white);
    letter-spacing: var(--normal-letter-spacing);
    text-transform: uppercase;
`

const Secondary = styled.span`
    font-family: var(--serif);
    font-size: 0.9em;
    font-style: italic;
    color: var(--white);
    letter-spacing: var(--normal-letter-spacing);
`