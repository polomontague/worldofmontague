import { API } from "@/lib/API"
import { User } from "@/types/User"
import { API_ROUTES } from "@/constants/api-routes"
import { UserNameBody, UserEmailBody, UserPasswordBody } from "@/schemas/users"

export const UsersService = {
    updateName: async (userId: number, data: UserNameBody) => {
        return API.put<User["name"]>({
            endpoint: API_ROUTES.updateUserName(userId),
            body: data,
            authorize: true
        })
    },
    updateEmail: async (userId: number, data: UserEmailBody) => {
        return API.put<{ email: string }>({
            endpoint: API_ROUTES.updateUserEmail(userId),
            body: data,
            authorize: true
        })
    },
    updatePassword: async (userId: number, data: UserPasswordBody) => {
        return API.put<undefined>({
            endpoint: API_ROUTES.updateUserPassword(userId),
            body: data,
            authorize: true
        })
    }
}