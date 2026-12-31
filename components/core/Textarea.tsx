"use client"
import styled from "styled-components"
import { FieldError } from "./FieldError"
import { FieldLabel } from "./FieldLabel"

type TextareaProps = {
    label: string,
    placeholder: string,
    error?: string,
    value: string,
    onChange: (value: string) => void
}

export const Textarea = ({ label, placeholder, error, value, onChange }: TextareaProps) => {
    return (
        <div>
            <FieldLabel label={label} />
            <StyledTextarea
                $error={Boolean(error)}
                rows={3}
                placeholder={placeholder}
                value={value}
                onChange={(evt) => onChange(evt.target.value)}
            />
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

const StyledTextarea = styled.textarea<{ $error: boolean }>`
    width: 100%;
    padding: var(--medium-spacing);
    border-width: var(--border-width);
    border-style: solid;
    border-color: ${({ $error }) => $error ? "var(--red)" : "var(--dark-grey)"};
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--color);
`