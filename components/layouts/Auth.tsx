import { ReactNode } from "react"
import { AuthFrame } from "@/components/AuthFrame"
import { ROUTES } from "@/constants/routes"

type AuthProps = {
    children: ReactNode
}

export const Auth = ({ children }: AuthProps) => {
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