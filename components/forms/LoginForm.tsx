"use client"
import { useContext } from "react"
import { TextInput } from "@/components/core/TextInput"
import { Form } from "@/components/core/Form"
import { PasswordInput } from "@/components/core/PasswordInput"
import { Validation } from "@/lib/Validation"
import { useCookies } from "react-cookie"
import { UserContext } from "@/contexts/UserContext"
import { Title } from "../core/Title"
import { AuthService } from "@/services/auth"
import { useRouter } from "next/navigation"
import { ROUTES } from "@/constants/routes"

export const LoginForm = () => {
    const [, setCookie] = useCookies()
    const { setUser } = useContext(UserContext)
    const router = useRouter()

    return (
        <div>
            <Title label="Welcome Back" />
            <Form
                initialValues={{
                    email: "",
                    password: ""
                }}
                submitLabel="Login"
                validate={({ email, password }) => ({
                    email: !Validation.email(email) ? "Invalid email" : undefined,
                    password: !Validation.password(password) ? "Invalid password" : undefined
                })}
                onSubmit={(values) => AuthService.login(values)}
                onSuccess={({ user, token, expires }) => {
                    setUser(user)
                    setCookie("token", token, {
                        path: "/",
                        expires: new Date(new Date().getTime() + (expires * 1000)),
                        sameSite: "strict",
                        secure: process.env.NODE_ENV === "production",
                        httpOnly: false,
                    })
                    router.push(ROUTES.account)
                }}
            >
                {(field) => (
                    <>
                        <TextInput label="Email Address" placeholder="you@example.com" {...field("email")} />
                        <PasswordInput label="Password" placeholder="Enter your password" {...field("password")} />
                    </>
                )}
            </Form>
        </div>
    )
}