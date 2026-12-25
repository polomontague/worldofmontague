import styled from "styled-components"
import { BreadcrumbTrail, Crumb } from "./BreadcrumbTrail"
import { Heading } from "../core/Heading"
import { Paragraph } from "../core/Paragraph"

type PageHeaderProps = {
    breadcrumbs: Crumb[],
    heading: string,
    description: string
}

export const PageHeader = ({ breadcrumbs, heading, description }: PageHeaderProps) => {
    return (
        <Header>
            <BreadcrumbTrail crumbs={breadcrumbs} />
            <Heading label={heading} />
            <Paragraph>{description}</Paragraph>
        </Header>
    )
}

const Header = styled.header`
    padding-bottom: var(--large-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);
`