import { Account } from "@/components/pages/Account"
import { PrivateRoute } from "@/components/core/PrivateRoute"

export default function AccountPage() {
    return (
        <PrivateRoute roles={[ "user", "admin" ]}>
            <Account />
        </PrivateRoute>
    )
}