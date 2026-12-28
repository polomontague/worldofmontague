import { Collection as CollectionType } from "@/types/Collection"
import { Banner } from "./Banner"
import styled from "styled-components"
import { Heading } from "@/components/core/Heading"
import { Eyebrow } from "@/components/core/Eyebrow"
import { Paragraph } from "@/components/core/Paragraph"
import { CollectionProduct } from "@/types/CollectionProduct"
import { ProductList } from "./ProductList"
import { PageFooter } from "@/components/core/PageFooter"

type CollectionProps = {
    collection: CollectionType,
    products: CollectionProduct[]
}

export const Collection = ({ collection, products }: CollectionProps) => {
    return (
        <article>
            <Banner collection={collection} />
            <section>
                <HeadingRow>
                    <HeadingContainer>
                        <Heading>The picks</Heading>
                    </HeadingContainer>
                    <Eyebrow label="02 Pieces" noSpacing />
                </HeadingRow>
                <Paragraph>
                    Some links are affiliate links.
                    I may earn a commission if you purchase through them.
                </Paragraph>
                <ProductList products={products} />
            </section>
            <PageFooter />
        </article>
    )
}

const HeadingRow = styled.div`
    display: flex;
    display: -webkit-flex;
    gap: var(--large-spacing);
    align-items: center;
`

const HeadingContainer = styled.div`
    flex: 1;
`