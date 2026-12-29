import { AdminLayout } from "@/components/layouts/AdminLayout"
import { ReactNode } from "react"

type LayoutProps = {
    children: ReactNode
}

export default function Layout({ children }: LayoutProps) {
    return (
        <AdminLayout>
            {children}
        </AdminLayout>
    )
}