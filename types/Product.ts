import { Brand } from "./Brand"
import { Category } from "./Category"

export type Product = {
    id: number,
    slug: string,
    name: string,
    brand: Brand,
    category: Category,
    description: string,
    image_url: string,
    url: string // Purchase Link
}