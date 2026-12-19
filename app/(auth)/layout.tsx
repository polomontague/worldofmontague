import { AuthFrame } from "@/components/AuthFrame"
import { ROUTES } from "@/constants/routes"
import { ReactNode } from "react"

type AuthLayoutProps = {
    children: ReactNode
}

export default function AuthLayout({ children }: AuthLayoutProps) {
    return (
        <AuthFrame
            links={[
                { href: ROUTES.auth.login, label: "Login" },
                { href: ROUTES.auth.register, label: "Join" }
            ]}
        >
            {children}
        </AuthFrame>
    )
}