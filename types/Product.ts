import { Brand } from "./Brand"

export type Product = {
    id: number,
    name: string,
    brand: Brand,
    url: string // Purchase Link
}