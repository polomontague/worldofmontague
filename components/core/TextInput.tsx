"use client"
import styled from "styled-components"
import { FieldError } from "./FieldError"
import { FieldLabel } from "./FieldLabel"

type TextInputProps = {
    label: string,
    placeholder: string,
    error?: string,
    value: string,
    onChange: (value: string) => void
}

export const TextInput = ({ label, placeholder, error, value, onChange }: TextInputProps) => {
    return (
        <div>
            <FieldLabel label={label} />
            <Input
                $error={Boolean(error)}
                type="text"
                placeholder={placeholder}
                value={value}
                onChange={(evt) => onChange(evt.target.value)}
            />
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

const Input = styled.input<{ $error: boolean }>`
    width: 100%;
    height: var(--field-size);
    padding-left: var(--medium-spacing);
    padding-right: var(--medium-spacing);
    background-color: var(--black);
    border-width: var(--border-width);
    border-style: solid;
    border-color: ${({ $error }) => $error ? "var(--red)" : "var(--dark-grey)"};
    font-family: var(--sans-serif);
    font-size: var(--medium-font-size);
    color: var(--white);

    &::placeholder {
        color: ${({ $error }) => $error ? "var(--red)" : "var(--grey)"};
        opacity: 1; /* Firefox */
    }

    &::-ms-input-placeholder { /* Edge 12 -18 */
        color: ${({ $error }) => $error ? "var(--red)" : "var(--grey)"};
    }

    &:-webkit-autofill { /* Chrome, Safari, Edge */
        -webkit-box-shadow: 0 0 0 1000px var(--black) inset;
        box-shadow: 0 0 0 1000px var(--black) inset;
        -webkit-text-fill-color: ${({ $error }) => $error ? "var(--red)" : "var(--grey)"};
        caret-color: ${({ $error }) => $error ? "var(--red)" : "var(--grey)"};
    }
`