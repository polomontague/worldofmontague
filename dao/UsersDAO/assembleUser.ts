import { User } from "@/types/User"
import { UserResult } from "./usersBaseQuery"
import { Utilities } from "@/lib/Utilities"

export const assembleUser = ({ id, first_name, last_name, email, role }: UserResult): User => {
    return {
        id,
        slug: Utilities.createSlug(`${first_name} ${last_name}`, id),
        name: {
            first: first_name,
            last: last_name
        },
        email,
        role
    }
}