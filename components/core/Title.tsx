import styled from "styled-components"

type TitleProps = {
    label: string
}

export const Title = ({ label }: TitleProps) => {
    return (
        <H1>{label}</H1>
    )
}

const H1 = styled.h1`
    font-family: var(--serif);
    font-size: var(--title-font-size);
    color: var(--white);
    line-height: 1;
    text-transform: capitalize;
    margin-bottom: var(--small-spacing);
`