import styled from "styled-components"

type FormErrorProps = {
    message: string
}

export const FormError = ({ message }: FormErrorProps) => {
    return (
        <Message>
            {message}
        </Message>
    )
}

export const Message = styled.p`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: var(--field-size);
    border: var(--border-width) solid var(--red);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--red);
`