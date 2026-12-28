import { CollectionProduct } from "@/types/CollectionProduct"
import { CollectionProductResult } from "./collectionProductsBaseQuery"
import { assembleProduct } from "../ProductsDAO/assembleProduct"

export const assembleCollectionProduct = ({ product, description }: CollectionProductResult): CollectionProduct => ({
    product: assembleProduct(product!),
    description
})