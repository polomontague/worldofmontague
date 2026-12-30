import { Admin } from "@/components/layouts/Admin"

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
    return (
        <Admin>
            {children}
        </Admin>
    )
}