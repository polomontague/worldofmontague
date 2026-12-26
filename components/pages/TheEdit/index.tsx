import { PageHeader } from "@/components/core/PageHeader"
import { Collections } from "./Collections"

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
            <Collections />
        </div>
    )
}