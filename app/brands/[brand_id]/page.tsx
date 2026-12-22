import { Brand } from "@/components/pages/Brand"

export default async function BrandPage({ params }: {
    params: Promise<{ slug: string }>
}) {
    const { slug } = await params

    return <Brand slug={slug} />
}