import { Brand } from "./Brand"
import { Image } from "./Image"

export type Product = {
    id: number,
    slug: string,
    name: string,
    description: string,
    brand: Brand,
    images: Image[],
    url: string // Purchase Link
}