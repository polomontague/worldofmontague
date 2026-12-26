import styled from "styled-components"

type EyebrowProps = {
    label: string
}

export const Eyebrow = ({ label }: EyebrowProps) => {
    return (
        <P>
            {label}
        </P>
    )
}

const P = styled.p`
    font-family: var(--sans-serif);
    font-size: var(--small-font-size);
    color: var(--grey);
    line-height: 1;
    text-transform: uppercase;
    margin-bottom: var(--small-spacing);
`