import { API_ROUTES } from "@/constants/api-routes"
import { API } from "@/lib/API"
import { RegisterBody, LoginBody } from "@/schemas/auth"
import { User } from "@/types/User"

export const AuthService = {
    register: async (data: RegisterBody) => {
        return API.post<{ user: User, token: string, type: string, expires: number }>({
            endpoint: API_ROUTES.register,
            body: data
        })
    },
    login: async (data: LoginBody) => {
        return API.post<{ user: User, token: string, type: string, expires: number }>({
            endpoint: API_ROUTES.login,
            body: data
        })
    },
    me: async () => {
        return API.get<{ user: User }>({
            endpoint: API_ROUTES.me,
            authorize: true
        })
    }
}