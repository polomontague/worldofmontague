import { PageHeader } from "../core/PageHeader"

export const Browse = () => {
    return (
        <div>
            <PageHeader
                breadcrumbs={[
                    { route: "/browse", label: "Browse" },
                    { label: "Tall Viallas Vase" }
                ]}
                heading="Browse"
                description="Collections with a point of view, organized around how you actually dress."
            />
        </div>
    )
}