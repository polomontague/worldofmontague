"use client"
import { useContext } from "react"
import { UserContext } from "@/contexts/UserContext"
import { LinkButton } from "@/components/core/LinkButton"
import { ROLES } from "@/constants/roles"
import { ROUTES } from "@/constants/routes"

export const AdminLink = () => {
    const { user } = useContext(UserContext)

    return user && user.role === ROLES.admin ? (
        <LinkButton route={ROUTES.admin} label="Admin" />
    ) : null
}