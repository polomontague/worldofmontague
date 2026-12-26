import { contract } from "@/prisma/db"

const { users, brands, categories, products, collections, collections_products } = contract.storage.namespaces.public.entries.table

export const COLUMN_LENGTHS = {
    users: {
        first_name: users.columns.first_name.typeParams.length,
        last_name: users.columns.last_name.typeParams.length,
        email: users.columns.email.typeParams.length
    },
    brands: {
        name: brands.columns.name.typeParams.length,
        url: brands.columns.url.typeParams.length
    },
    categories: {
        name: categories.columns.name.typeParams.length
    },
    products: {
        name: products.columns.name.typeParams.length,
        description: products.columns.description.typeParams.length,
        image_url: products.columns.image_url.typeParams.length,
        url: products.columns.url.typeParams.length
    },
    collections: {
        name: collections.columns.name.typeParams.length,
        description: collections.columns.description.typeParams.length
    },
    collections_products: {
        description: collections_products.columns.description.typeParams.length
    }
}