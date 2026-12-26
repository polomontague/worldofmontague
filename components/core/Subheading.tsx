import styled from "styled-components"

type SubheadingProps = {
    label: string
}

export const Subheading = ({ label }: SubheadingProps) => {
    return (
        <H3>
            {label}
        </H3>
    )
}

const H3 = styled.h3`
    font-family: var(--serif);
    font-size: var(--subheading-font-size);
    color: var(--white);
    text-transform: capitalize;
    margin-bottom: var(--small-spacing);
`