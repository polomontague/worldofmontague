import styled from "styled-components"
import { WarningCircleIcon } from "@phosphor-icons/react"

type FieldErrorProps = {
    message?: string
}
export const FieldError = ({ message }: FieldErrorProps) => {
    return (
        <Background>
            <Icon aria-hidden="true" />
            <Message>{message}</Message>
        </Background>
    )
}

const Background = styled.p`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    gap: var(--very-small-spacing);
    margin-top: var(--small-spacing);
`

const Icon = styled(WarningCircleIcon)`
    width: var(--normal-font-size);
    height: var(--normal-font-size);
    fill: var(--red);
`

const Message = styled.span`
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--red);
`