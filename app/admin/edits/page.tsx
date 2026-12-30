import { Collections } from "@/components/pages/Collections"
import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function CollectionsPage() {
    return (
        <PrivateRoute roles={[ "admin" ]}>
            <Collections />
        </PrivateRoute>
    )
}