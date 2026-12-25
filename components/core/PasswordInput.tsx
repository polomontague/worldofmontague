"use client"
import styled from "styled-components"
import { useState } from "react"

type PasswordInputProps = {
    borderless?: boolean,
    placeholder: string,
    value: string,
    onChange: (value: string) => void
}

export const PasswordInput = ({ borderless = false, placeholder, value, onChange }: PasswordInputProps) => {
    const [showing, setShowing] = useState(false)

    return (
        <Background $borderless={borderless}>
            <Input
                type={showing ? "text" : "password"}
                placeholder={placeholder}
                value={value}
                onChange={(evt) => onChange(evt.target.value)}
            />
            <Button
                type="button"
                onClick={() => setShowing(!showing)}
            >
                {showing ? "Hide" : "Show"}
            </Button>
        </Background>
    )
}

const Background = styled.div<{ $borderless: boolean }>`
    display: -webkit-flex;
    display: flex;
    width: 100%;
    height: var(--field-size);
    background-color: var(--black);
    border: ${({ $borderless }) => $borderless ? "none" : "var(--border-width) solid var(--dark-grey)"};
`

const Input = styled.input`
    flex: 1;
    height: 100%;
    padding-left: var(--medium-spacing);
    background-color: transparent;
    border: none;
    border-radius: 0;
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);

    &::placeholder {
        color: var(--grey);
        opacity: 1; /* Firefox */
    }

    &::-ms-input-placeholder { /* Edge 12 -18 */
        color: var(--grey);
    }

    &:-webkit-autofill { /* Chrome, Safari, Edge */
        -webkit-box-shadow: 0 0 0 1000px var(--black) inset;
        box-shadow: 0 0 0 1000px var(--black) inset;
        -webkit-text-fill-color: var(--white);
        caret-color: var(--white);
    }
`

const Button = styled.button`
    display: -webkit-flex;
    display: flex;
    align-items: center;
    height: 100%;
    padding: 0 var(--medium-spacing) 0 var(--medium-spacing);
    background-color: transparent;
    border: none;
    border-radius: 0;
    outline: none;
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);
`