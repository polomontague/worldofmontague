import styled from "styled-components"

export const Logo = () => {
    return (
        <Wrapper>
            <Primary>World</Primary>
            <Secondary> of </Secondary>
            <Primary>Montague</Primary>
        </Wrapper>
    )
}

const Wrapper = styled.h1`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    gap: var(--small-spacing);
    font-size: 28px;
    letter-spacing: var(--normal-letter-spacing);
`

const Primary = styled.span`
    font-family: var(--serif);
    font-weight: normal;
    text-transform: uppercase;
`

const Secondary = styled.span`
    font-family: var(--serif);
    font-size: 0.9em;
    font-style: italic;
`