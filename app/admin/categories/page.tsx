import { Categories } from "@/components/pages/Categories"
import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function CategoriesPage() {
    return (
        <PrivateRoute roles={[ "admin" ]}>
            <Categories />
        </PrivateRoute>
    )
}