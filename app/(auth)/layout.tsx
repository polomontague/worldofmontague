import { Auth } from "@/components/layouts/Auth"

export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <Auth>
            {children}
        </Auth>
    )
}