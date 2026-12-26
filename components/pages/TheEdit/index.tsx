import { PageHeader } from "@/components/core/PageHeader"

export const TheEdit = () => {
    return (
        <div>
            <PageHeader
                breadcrumbs={[
                    { label: "The Edit" }
                ]}
                heading="The Edit"
                description="The latest edit, and an archive of every collection that came before it."
            />
        </div>
    )
}