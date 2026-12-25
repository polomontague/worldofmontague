import { User } from "@/types/User"
import { usersBaseQuery } from "./usersBaseQuery"
import { assembleUser } from "./assembleUser"
import { db } from "@/prisma/db"
import { websearchToTsquery } from "@prisma/orm-postgres/target/full-text"

type UserData = Omit<User, "id" | "slug" | "role"> & {
    email: string,
    password: string
}

type GetUsersOptions = {
    search?: string,
    email?: string,
    limit?: number,
    offset?: number
}

type NameData = User["name"]

export const UsersDAO = {
    createUser: async ({ name: { first, last }, email, password }: UserData): Promise<User> => {
        const result = await usersBaseQuery().create({
            first_name: first,
            last_name: last,
            email,
            password
        })
        return assembleUser(result)
    },
    getUsers: async ({ search, email, limit, offset }: GetUsersOptions): Promise<User[]> => {
        let query = usersBaseQuery()
        if (search) query = query.using.users_search(websearchToTsquery(search))
        if (email) query = query.where({ email })
        if (limit) query = query.limit(limit)
        if (offset) query = query.offset(offset)
        const results = await query.all()
        return results.map(result => assembleUser(result))
    },
    getUserById: async (userId: number): Promise<User | undefined> => {
        const result = await usersBaseQuery().where({
            id: userId
        }).first()
        return result ? assembleUser(result) : undefined
    },
    getPasswordByUserId: async (userId: number): Promise<string | undefined> => {
        const result = await db.orm.public.User.select("password").where({
            id: userId
        }).first()
        return result ? result.password : undefined
    },
    updateName: async (userId:  number, { first, last }: NameData): Promise<User["name"] | undefined> => {
        const result = await db.orm.public.User.select("first_name", "last_name").where({
            id: userId
        }).updateFirst({
            first_name: first,
            last_name: last
        })
        return result ? {
            first: result.first_name,
            last: result.last_name
        } : undefined
    },
    updateEmail: async (userId: number, email: string): Promise<string | undefined> => {
        const result = await db.orm.public.User.select("email").where({
            id: userId
        }).updateFirst({ email })
        return result ? result.email : undefined
    },
    updatePassword: async (userId: number, password: string): Promise<void> => {
        await db.orm.public.User.where({
            id: userId
        }).updateFirst({ password })
    },
    deleteUser: async (userId: number): Promise<User | undefined> => {
        const result = await usersBaseQuery().where({
            id: userId
        }).deleteFirst()
        return result ? assembleUser(result) : undefined
    }
}