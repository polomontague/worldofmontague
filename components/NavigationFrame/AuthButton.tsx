"use client"
import styled from "styled-components"
import Link from "next/link"
import { UserContext } from "@/contexts/UserContext"
import { useContext } from "react"
import { ROUTES } from "@/constants/routes"

export const AuthButton = () => {
    const { user } = useContext(UserContext)

    return user ? (
        <Button
            href={ROUTES.account}
        >
            Account
        </Button>
    ) : (
        <Button
            href={ROUTES.login}
        >
            Login
        </Button>
    )
}

const Button = styled(Link)`
    display: -webkit-flex;
    display: flex;
    justify-content: center;
    align-items: center;
    height: var(--main-navigation-button-height);
    background-color: var(--black);
    padding-left: var(--large-spacing);
    padding-right: var(--large-spacing);
    font-family: var(--sans-serif);
    font-size: var(--normal-font-size);
    color: var(--white);

    @media screen and (max-width: 1000px) {
        height: 100%;
    }
`