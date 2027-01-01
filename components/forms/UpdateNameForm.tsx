"use client"
import { useContext } from "react"
import { Form } from "../core/Form"
import { TextInput } from "../core/TextInput"
import { UsersService } from "@/services/users"
import { UserContext } from "@/contexts/UserContext"
import { User } from "@/types/User"

type UpdateNameFormProps = {
    user: User,
    onSuccess: () => void
}

export const UpdateNameForm = ({ user, onSuccess }: UpdateNameFormProps) => {
    const { setUser } = useContext(UserContext)

    return (
        <Form
            initialValues={{
                firstName: user.name.first,
                lastName: user.name.last
            }}
            submitLabel="Update Name"
            validate={({ firstName, lastName }) => ({
                firstName: !firstName ? "First name is required" : undefined,
                lastName: !lastName ? "Last name is required" : undefined
            })}
            onSubmit={(values) => UsersService.updateName(user.id, {
                first: values.firstName,
                last: values.lastName
            })}
            onSuccess={({ first, last }) => {
                setUser({
                    ...user,
                    name: {
                        first,
                        last
                    }
                })
                onSuccess()
            }}
        >
            {(field) => (
                <>
                    <TextInput label="First Name" placeholder="Your First Name" {...field("firstName")} />
                    <TextInput label="Last Name" placeholder="Your Last Name" {...field("lastName")} />
                </>
            )}
        </Form>
    )
}