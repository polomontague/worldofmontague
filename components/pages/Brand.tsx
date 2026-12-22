"use client"
import { BrandsService } from "@/services/brands"
import { useEffect, useState } from "react"
import { Brand as BrandType } from "@/types/Brand"
import { Utilities } from "@/lib/Utilities"

type BrandProps = {
    slug: string
}

export const Brand = ({ slug }: BrandProps) => {
    const [brand, setBrand] = useState<BrandType | undefined>(undefined)
    const brandId = Utilities.getIdFromSlug(slug)

    useEffect(() => {
        BrandsService.getBrandById(brandId).then(body => {
            if (body.success) {
                setBrand(body.data.brand)
            }
        })
    }, [])

    return (
        <div>
            {brand ? (
                <h1>{brand.name}</h1>
            ) : null}
        </div>
    )
}