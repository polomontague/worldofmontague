import { Brand } from "./Brand"

export type Product = {
    id: number,
    slug: string,
    name: string,
    brand: Brand,
    description: string,
    image_url: string,
    url: string // Purchase Link
}