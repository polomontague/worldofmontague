"use client"
import { useEffect, useState } from "react"
import { Brand } from "@/types/Brand"
import { BrandsService } from "@/services/brands"
import { BrandList } from "@/components/BrandList"

type BrandsProps = {
    slug: string
}

export const Brands = () => {
    const [brands, setBrands] = useState<Brand[]>([])

    useEffect(() => {
        BrandsService.getBrands({}).then(body => {
            if (body.success) {
                setBrands(body.data.brands)
            }
        })
    }, [])

    return (
        <div>
            Brands
            <BrandList brands={brands} />
        </div>
    )
}