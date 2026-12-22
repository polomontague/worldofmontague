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
                { href: ROUTES.login, label: "Login" },
                { href: ROUTES.register, label: "Join" }
            ]}
        >
            {children}
        </AuthFrame>
    )
}