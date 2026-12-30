import { ReactNode } from "react"
import { Auth } from "@/lib/Auth"
import { UserProvider } from "@/providers/UserProvider"

type UserLoaderProps = {
    children: ReactNode
}

export const UserLoader = async ({ children }: UserLoaderProps) => {
    const user = await Auth.getUser()

    return (
        <UserProvider initialUser={user}>
            {children}
        </UserProvider>
    )
}