import { API } from "@/lib/API"
import { User } from "@/types/User"
import { API_ROUTES } from "@/constants/api-routes"
import { UserNameBody } from "@/schemas/users"

export const UsersService = {
    updateName: async (userId: number, data: UserNameBody) => {
        return API.put<User["name"]>({
            endpoint: API_ROUTES.updateUserName(userId),
            body: data,
            authorize: true
        })
    }
}