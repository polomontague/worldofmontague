"use client"
import { BrandsContext } from "@/contexts/BrandsContext"
import { BrandsService } from "@/services/brands"
import { Brand } from "@/types/Brand"
import { ReactNode, useState, useEffect } from "react"

type BrandsProviderProps = {
    children: ReactNode
}

export const BrandsProvider = ({ children }: BrandsProviderProps) => {
    const [brands, setBrands] = useState<Brand[]>([])

    useEffect(() => {
        BrandsService.getBrands({}).then(body => {
            if (body.success) {
                setBrands(body.data.brands)
            }
        })
    }, [])

    return (
        <BrandsContext.Provider
            value={{
                brands
            }}
        >
            {children}
        </BrandsContext.Provider>
    )
}