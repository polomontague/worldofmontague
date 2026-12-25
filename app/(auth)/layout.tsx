import { AuthFrame } from "@/components/AuthFrame"
import { ROUTES } from "@/constants/routes"
import { ReactNode } from "react"

type AuthLayoutProps = {
    children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <AuthFrame
            options={[
                { route: ROUTES.login, label: "Login" },
                { route: ROUTES.register, label: "Join" }
            ]}
        >
            {children}
        </AuthFrame>
    )
}