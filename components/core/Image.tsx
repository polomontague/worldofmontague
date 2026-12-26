import styled from "styled-components"

type Ratio = "square" | "portrait" | "landscape" | "wide"

type ImageProps = {
    url: string,
    ratio: Ratio
}

export const Image = ({ url, ratio }: ImageProps) => {
    return (
        <Img
            src={url}
            $ratio={ratios[ratio]}
        />
    )
}

const ratios: Record<Ratio, string> = {
    square: "1 / 1",
    portrait: "4 / 5",
    landscape: "4 / 3",
    wide: "16 / 9"
}

const Img = styled.img<{ $ratio: string }>`
    width: 100%;
    aspect-ratio: ${({ $ratio}) => $ratio};
    object-fit: cover;
`