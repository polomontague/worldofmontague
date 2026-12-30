"use client"
import { UserContext } from "@/contexts/UserContext"
import { useState, ReactNode } from "react"
import { User } from "@/types/User"

type UserProviderProps = {
    initialUser: User | undefined,
    children: ReactNode
}

export const UserProvider = ({ initialUser, children }: UserProviderProps) => {
    const [user, setUser] = useState<User | undefined>(initialUser)

    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    )
}