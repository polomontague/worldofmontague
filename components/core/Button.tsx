import styled from "styled-components"
import { Spinner } from "./Spinner"

type ButtonProps = {
    label: string,
    disabled?: boolean,
    loading?: boolean,
    onClick?: () => void
}

export const Button = ({ label, disabled = false, loading = false, onClick }: ButtonProps) => {
    return (
        <StyledButton
            disabled={disabled || loading}
            onClick={onClick ? () => onClick() : undefined}
        >
            {label}
            {loading ? (
                <ContainerSpinner>
                    <Spinner />
                </ContainerSpinner>
            ) : null}
        </StyledButton>
    )
}

const StyledButton = styled.button`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 100%;
    height: var(--field-size);
    background-color: var(--white);
    border: none;
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--black);
    position: relative;

    &:disabled{
        background-color: var(--very-dark-grey);
        border: var(--border-width) solid var(--dark-grey);
        color: var(--grey);
    }
`

const ContainerSpinner = styled.div`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
`