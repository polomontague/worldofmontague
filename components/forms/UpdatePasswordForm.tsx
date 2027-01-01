"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { PasswordInput } from "../core/PasswordInput"
import { Validation } from "@/lib/Validation"
import { UsersService } from "@/services/users"
import { UserContext } from "@/contexts/UserContext"

type UpdatePasswordFormProps = {
    onSuccess: () => void
}

export const UpdatePasswordForm = ({ onSuccess }: UpdatePasswordFormProps) => {
    const { user } = useContext(UserContext)

    if (!user) return

    return (
        <Form
            initialValues={{
                currentPassword: "",
                newPassword: "",
                confirmPassword: ""
            }}
            submitLabel="Update Password"
            validate={({ currentPassword, newPassword, confirmPassword }) => ({
                currentPassword: !Validation.password(currentPassword) ? "Invalid password" : undefined,
                newPassword: !Validation.password(newPassword) ? "Invalid password" : undefined,
                confirmPassword: newPassword !== confirmPassword ? "Passwords do not match" : undefined
            })}
            onSubmit={(values) => UsersService.updatePassword(user.id, {
                current_password: values.currentPassword,
                new_password: values.newPassword
            })}
            onSuccess={() => onSuccess()}
        >
            {(field) => (
                <>
                    <PasswordInput label="Current Password" placeholder="Enter your current password" {...field("currentPassword")} />
                    <PasswordInput label="New Password" placeholder="Enter your new password" {...field("newPassword")} />
                    <PasswordInput label="Confirm Password" placeholder="Confirm your new password" {...field("confirmPassword")} />
                </>
            )}
        </Form>
    )
}