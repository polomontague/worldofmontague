"use client"
import { useState, useContext } from "react"
import { TextInput } from "@/components/core/TextInput"
import Form from "@/components/core/Form"
import { PasswordInput } from "@/components/core/PasswordInput"
import { FieldFrame } from "@/components/core/FieldFrame"
import { Button } from "@/components/core/Button"
import { Validation } from "@/lib/Validation"
import { useCookies } from "react-cookie"
import { UserContext } from "@/contexts/UserContext"
import { Title } from "../core/Title"
import { AuthService } from "@/services/auth"
import { FormError } from "../core/FormError"
import { useRouter } from "next/navigation"
import { ROUTES } from "@/constants/routes"

type FieldErrors = {
    email?: string,
    password?: string
}

export const LoginForm = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [cookies, setCookie] = useCookies()
    const { setUser } = useContext(UserContext)
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
    const [formError, setFormError] = useState("")
    const router = useRouter()

    const validate = (): FieldErrors => ({
        email: !Validation.email(email) ? "Invalid email" : undefined,
        password: !Validation.password(password) ? "Invalid password" : undefined
    })

    const handleSubmit = () => {
        setFormError("")
        const errors = validate()
        setFieldErrors(errors)
        if (errors.email || errors.password) return
        setLoading(true)
        AuthService.login({
            email,
            password
        }).then(body => {
            setLoading(false)
            if (body.success) {
                setUser(body.data.user)
                setCookie("token", body.data.token, {
                    path: "/",
                    expires: new Date(new Date().getTime() + (body.data.expires * 1000)),
                    sameSite: "strict",
                    secure: process.env.NODE_ENV === "production",
                    httpOnly: false,
                })
                router.push(ROUTES.account)
            } else {
                setFormError(body.error.message)
            }
        })
    }

    return (
        <Form onSubmit={handleSubmit}>
            <Title label="Welcome Back" />
            <FieldFrame>
                {formError ? <FormError message={formError} /> : null}
                <TextInput label="Email Address" placeholder="you@example.com" error={fieldErrors.email} value={email} onChange={setEmail} />
                <PasswordInput label="Password" placeholder="Enter your password" error={fieldErrors.password} value={password} onChange={setPassword} />
                <Button label="Login" disabled={loading} />
            </FieldFrame>
        </Form>
    )
}