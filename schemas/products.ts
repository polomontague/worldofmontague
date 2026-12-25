import { Validation } from "@/lib/Validation"
import z from "zod"

export const ProductSchemas = {
    product: {
        body: z.object({
            name: z.string("name must be a string").trim().min(1, "name must be 1 or more characters"),
            description: z.string("description must be a string").trim().min(1, "description must be a string"),
            brand_id: z.number("brand_id must be a number").min(1, "brand_id must be 1 or greater"),
            images: z.array(z.object({
                width: z.number("width must be a number").min(1, "width must be 1 or greater"),
                height: z.number("height must be a number").min(1, "height must be 1 or greater"),
                url: z.string("url must be a string").trim().refine(value => Validation.url(value), "url must be a valid url")
            }, "elements of images must be an object"), "images must be an array").min(1, "images must have 1 or more elements"),
            url: z.string("url must be a string").trim().refine(value => Validation.url(value), "url must be a valid url")
        })
    }
}