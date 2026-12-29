"use client"
import { BrandsContext } from "@/contexts/BrandsContext"
import { useContext } from "react"
import { BrandList } from "./BrandList"

export const Brands = () => {
    const { brands } = useContext(BrandsContext)

    return (
        <div>
            <BrandList brands={brands} />
        </div>
    )
}