import styled from "styled-components"

type EyebrowProps = {
    label: string,
    noSpacing?: boolean
}

export const Eyebrow = ({ label, noSpacing }: EyebrowProps) => {
    return (
        <P $spacing={!noSpacing}>
            {label}
        </P>
    )
}

const P = styled.p<{ $spacing: boolean }>`
    font-family: var(--sans-serif);
    font-size: var(--very-small-font-size);
    color: var(--grey);
    line-height: 1;
    letter-spacing: var(--normal-letter-spacing);
    text-transform: uppercase;
    margin-bottom: ${({ $spacing }) => $spacing ? "var(--small-spacing)" : "0"};
`