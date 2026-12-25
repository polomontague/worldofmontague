import styled from "styled-components"

type HeadingProps = {
    label: string
}

export const Heading = ({ label }: HeadingProps) => {
    return (
        <H1>{label}</H1>
    )
}

const H1 = styled.h1`
    font-family: var(--serif);
    font-size: var(--heading-font-size);
    color: var(--white);
    line-height: 1;
    text-transform: capitalize;
    margin-bottom: var(--small-spacing);
`