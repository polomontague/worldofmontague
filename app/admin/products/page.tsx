import { Products } from "@/components/pages/Products"
import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function ProductsPage() {
    return (
        <PrivateRoute roles={[ "admin" ]}>
            <Products />
        </PrivateRoute>
    )
}