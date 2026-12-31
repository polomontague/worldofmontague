"use client"
import styled from "styled-components"
import { Image } from "./Image"
import { FieldLabel } from "./FieldLabel"
import { FieldError } from "./FieldError"

type ImagePickerProps = {
    label: string,
    error?: string,
    value: string,
    onChange: (value: string) => void
}

export const ImagePicker = ({ label, error, value, onChange }: ImagePickerProps) => {
    const handleClick = async () => {
        const text = await navigator.clipboard.readText()
        onChange(text.trim())
    }

    return (
        <div>
            <FieldLabel label={label} />
            <PasteButton
                type="button"
                onClick={handleClick}
            >
                <Image url={value} ratio="square" />
            </PasteButton>
            {error ? <FieldError message={error} /> : null}
        </div>
    )
}

const PasteButton = styled.button`
    width: 100%;
`