"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { Validation } from "@/lib/Validation"
import { UsersService } from "@/services/users"
import { UserContext } from "@/contexts/UserContext"

type UpdateEmailFormProps = {
    onSuccess: () => void
}

export const UpdateEmailForm = ({ onSuccess }: UpdateEmailFormProps) => {
    const { user, setUser } = useContext(UserContext)

    if (!user) return

    return (
        <Form
            initialValues={{
                email: user.email
            }}
            submitLabel="Update Email"
            validate={({ email }) => ({
                email: !Validation.email(email) ? "Invalid email" : undefined
            })}
            onSubmit={(values) => UsersService.updateEmail(user.id, values)}
            onSuccess={({ email }) => {
                setUser({
                    ...user,
                    email
                })
                onSuccess()
            }}
        >
            {(field) => (
                <TextInput label="Email Address" placeholder="you@example.com" {...field("email")} />
            )}
        </Form>
    )
}