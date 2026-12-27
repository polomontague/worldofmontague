import styled from "styled-components"
import { LogoIcon } from "@/components/svg/LogoIcon"

export const Logo = () => {
    return (
        <Outline>
            <Square>
                <LogoIcon />
            </Square>
        </Outline>
    )
}

const Outline = styled.div`
    width: 64px;
    height: 64px;
    padding: 2px;
    border: var(--border-width) solid var(--white);
`

const Square = styled.div`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    width: 100%;
    height: 100%;
    background-color: var(--white);

    & > svg{
        width: 100%;
        fill: var(--black);
    }
`