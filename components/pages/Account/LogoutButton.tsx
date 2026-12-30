"use client"
import { Button } from "@/components/core/Button"
import { UserContext } from "@/contexts/UserContext"
import { useContext } from "react"
import { useCookies } from "react-cookie"
import { useRouter } from "next/navigation"
import { ROUTES } from "@/constants/routes"

export const LogoutButton = () => {
    const { setUser } = useContext(UserContext)
    const [cookies, setCookie, removeCookie] = useCookies()
    const router = useRouter()

    const handleLogoutClick = () => {
        setUser(undefined)
        removeCookie("token")
        router.push(ROUTES.login)
    }

    return (
        <Button label="Logout" onClick={handleLogoutClick} />
    )
}