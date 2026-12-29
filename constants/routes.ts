export const ROUTES = {
    login: "/login",
    register: "/join",
    brand: (slug: string) => `/brands/${slug}`,
    home: "/",
    browse: "/browse",
    account: "/account",
    edit: (slug: string) => `/edits/${slug}`,
    admin: "/admin",
    products: "/admin/products",
    brands: "/admin/brands",
    categories: "/admin/categories",
    collections: "/admin/edits"
}