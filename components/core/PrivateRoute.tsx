"use client"
import { ReactNode, useContext } from "react"
import { UserContext } from "@/contexts/UserContext"
import { Role } from "@/types/User"
import { redirect } from "next/navigation"
import { ROUTES } from "@/constants/routes"

type PrivateRouteProps = {
    roles: Role[],
    children: ReactNode
}

export const PrivateRoute = ({ roles, children }: PrivateRouteProps) => {
    const { user } = useContext(UserContext)

    if (!user || !roles.includes(user.role)) redirect(ROUTES.login)

    return children
}