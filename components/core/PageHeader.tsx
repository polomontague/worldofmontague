import styled from "styled-components"
import { BreadcrumbTrail, Crumb } from "./BreadcrumbTrail"
import { Title } from "./Title"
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
            <Title label={heading} />
            <Paragraph noSpacing>{description}</Paragraph>
        </Header>
    )
}

const Header = styled.header`
    padding-bottom: var(--large-spacing);
    margin-bottom: var(--medium-spacing);
    border-bottom: var(--border-width) solid var(--dark-grey);
`