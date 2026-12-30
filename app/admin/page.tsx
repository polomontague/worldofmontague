import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function AdminPage() {
    return (
        <PrivateRoute roles={[ "admin" ]}>
            <div>
                Admin Page
            </div>
        </PrivateRoute>
    )
}