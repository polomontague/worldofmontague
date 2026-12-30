import styled from "styled-components"

type FieldLabelProps = {
    label: string
}

export const FieldLabel = ({ label }: FieldLabelProps) => {
    return (
        <Label>
            {label}
        </Label>
    )
}

const Label = styled.label`
    display: block;
    margin-bottom: var(--small-spacing);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);
    text-transform: capitalize;
`