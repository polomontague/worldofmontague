import { ReactNode } from "react"
import { LinkBar } from "@/components/core/LinkBar"
import { ROUTES } from "@/constants/routes"
import { ProductsProvider } from "@/providers/ProductsProvider"
import { CollectionsProvider } from "@/providers/CollectionsProvider"
import { BrandsProvider } from "@/providers/BrandsProvider"

type AdminLayoutProps = {
    children: ReactNode
}

export const AdminLayout = ({ children }: AdminLayoutProps) => {
    return (
        <ProductsProvider>
            <CollectionsProvider>
                <BrandsProvider>
                    <div>
                        <LinkBar
                            options={[
                                { route: ROUTES.products, label: "Products" },
                                { route: ROUTES.collections, label: "Edits" },
                                { route: ROUTES.brands, label: "Brands" },
                                { route: ROUTES.categories, label: "Categories" }
                            ]}
                        />
                        {children}
                    </div>
                </BrandsProvider>
            </CollectionsProvider>
        </ProductsProvider>
    )
}