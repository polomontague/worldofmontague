import { Brands } from "@/components/pages/Brands"
import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function BrandsPage() {
    return (
        <PrivateRoute roles={[ "admin" ]}>
            <Brands />
        </PrivateRoute>
    )
}