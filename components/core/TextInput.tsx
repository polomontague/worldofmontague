"use client"
import styled from "styled-components"
import { FieldError } from "./FieldError"
import { FieldLabel } from "./FieldLabel"

type TextInputProps = {
    borderless?: boolean,
    label: string,
    placeholder: string,
    error?: string,
    value: string,
    onChange: (value: string) => void
}

export const TextInput = ({ borderless = false, label, placeholder, error, value, onChange }: TextInputProps) => {
    return (
        <div>
            <FieldLabel label={label} />
            <Input
                type="text"
                $borderless={borderless}
                placeholder={placeholder}
                value={value}
                onChange={(evt) => onChange(evt.target.value)}
            />
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

const Input = styled.input<{ $borderless: boolean }>`
    width: 100%;
    height: var(--field-size);
    padding-left: var(--medium-spacing);
    padding-right: var(--medium-spacing);
    background-color: var(--black);
    border: ${({ $borderless }) => $borderless ? "none" : "var(--border-width) solid var(--dark-grey)"};
    font-family: var(--sans-serif);
    font-size: var(--medium-font-size);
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