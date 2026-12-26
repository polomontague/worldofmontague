export type Category = {
    id: number,
    slug: string,
    name: string,
    parent_id?: number
}

export type NestedCategory = {
    id: number,
    slug: string,
    name: string,
    children: NestedCategory[]
}