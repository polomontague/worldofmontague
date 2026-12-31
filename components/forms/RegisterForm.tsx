"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { PasswordInput } from "../core/PasswordInput"
import { FieldGroup } from "../core/FieldGroup"
import { Validation } from "@/lib/Validation"
import { AuthService } from "@/services/auth"
import { UserContext } from "@/contexts/UserContext"
import { useCookies } from "react-cookie"

export const RegisterForm = () => {
    const { setUser } = useContext(UserContext)
    const [, setCookie] = useCookies()

    return (
        <Form
            initialValues={{
                "name.first": "",
                "name.last": "",
                email: "",
                password: "",
                confirmPassword: ""
            }}
            submitLabel="Join"
            validate={(values) => ({
                "name.first": !values["name.first"] ? "First name is required" : undefined,
                "name.last": !values["name.last"] ? "Last name is required" : undefined,
                email: !Validation.email(values.email) ? "Invalid email" : undefined,
                password: !Validation.password(values.password) ? "Invalid password" : undefined,
                confirmPassword: values.password !== values.confirmPassword ? "Passwords do not match" : undefined
            })}
            onSubmit={(values) => AuthService.register({
                name: {
                    first: values["name.first"],
                    last: values["name.last"]
                },
                email: values.email,
                password: values.password
            })}
            onSuccess={({ user, token, expires }) => {
                setUser(user)
                setCookie("token", token, {
                    path: "/",
                    expires: new Date(new Date().getTime() + (expires * 1000)),
                    sameSite: "strict",
                    secure: process.env.NODE_ENV === "production",
                    httpOnly: false,
                })
            }}
        >
            {(field) => (
                <>
                    <FieldGroup label="Name">
                        <TextInput label="First Name" placeholder="First Name..." {...field("name.first")} />
                        <TextInput label="Last Name" placeholder="Last Name..." {...field("name.last")} />
                    </FieldGroup>
                    <TextInput placeholder="Email..." label="Email Address" {...field("email")} />
                    <FieldGroup label="Password">
                        <PasswordInput borderless label="Create Password" placeholder="Password..." {...field("password")} />
                        <PasswordInput borderless label="Confirm Password" placeholder="Confirm Password..." {...field("confirmPassword")} />
                    </FieldGroup>
                </>
            )}
        </Form>
    )
}