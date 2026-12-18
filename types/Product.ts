import { Brand } from "./Brand"
import { Image } from "./Image"

export type Product = {
    id: number,
    name: string,
    brand: Brand,
    images: Image[],
    url: string // Purchase Link
}