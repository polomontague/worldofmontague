import { PageHeader } from "@/components/core/PageHeader"
import { Products } from "./Products"
import { PageFooter } from "@/components/core/PageFooter"

export const Browse = () => {
    return (
        <div>
            <PageHeader
                breadcrumbs={[
                    { label: "Browse" }
                ]}
                heading="Browse"
                description="Collections with a point of view, organized around how you actually dress."
            />
            <Products />
            <PageFooter />
        </div>
    )
}