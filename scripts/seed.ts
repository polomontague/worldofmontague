import { BrandsDAO } from "@/dao/BrandsDAO"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { CategoriesDAO } from "@/dao/CategoriesDAO"
import { BrandSchemas } from "@/schemas/brands"
import { ProductSchemas } from "@/schemas/products"
import { CollectionSchemas } from "@/schemas/collections"
import { CollectionProductsDAO } from "@/dao/CollectionProductsDAO"

type SeedBrand = {
    name: string,
    url: string
}

type SeedCategory = {
    name: string,
    children?: SeedCategory[]
}

type SeedProduct = {
    brand: string,
    category: string,
    name: string,
    description: string,
    slug: string,
    image: string
}

type SeedCollection = {
    name: string,
    description: string,
    products: {
        slug: string,
        description: string
    }[]
}

const BRANDS: SeedBrand[] = [
    { name: "Time Resistance", url: "https://timeresistance.com" },
    { name: "Acme Cultum", url: "https://atorie.com/stores/acme%20cultum" },
    { name: "Half Work", url: "https://atorie.com/stores/half%20work" },
    { name: "Marc Nolan", url: "https://marcnolan.com" },
    { name: "Axel Arigato", url: "https://axelarigato.com" },
    { name: "Thursday Boots", url: "https://thursdayboots.com" },
    { name: "Craftd London", url: "https://craftdlondon.com" },
    { name: "Cultum", url: "https://atorie.com/stores/cultum" }
]

const CATEGORIES: SeedCategory[] = [
    {
        name: "Clothing",
        children: [
            { name: "Coats" },
            { name: "Shirts" }
        ]
    },
    {
        name: "Shoes",
        children: [
            { name: "Loafers" },
            { name: "Boots" },
            { name: "Sneakers" }
        ]
    },
    {
        name: "Accessories",
        children: [
            { name: "Bags" },
            { name: "Wallets" }
        ]
    },
    {
        name: "Jewellery",
        children: [
            { name: "Rings" },
            { name: "Bracelets" },
            { name: "Pendants" }
        ]
    }
]

const PRODUCTS: SeedProduct[] = [
    { brand: "Time Resistance", category: "Bags", slug: "time-resistance-hamlet-bag", name: "Large Italian Leather Doctor Bag - Hamlet", image: "https://i.etsystatic.com/10661967/r/il/bc1ba0/6805357001/il_1588xN.6805357001_gf5v.jpg", description: "A large doctor bag in Italian leather with a wide frame opening and a structured body that holds its shape." },
    { brand: "Acme Cultum", category: "Coats", slug: "acme-cultum-double-breasted-overcoat", name: "Wool Double-Breasted Overcoat", image: "https://d3sxx0v5qcg9oj.cloudfront.net/nano-banana/b3358353-f12f-470f-a915-987ebebd5a9c.jpg?w=1200&q=75&format=webp", description: "A double-breasted wool overcoat with a long, clean line, cut to sit over a jacket or knit." },
    { brand: "Half Work", category: "Wallets", slug: "half-work-button-wallet", name: "Leather Button Wallet", image: "https://d3sxx0v5qcg9oj.cloudfront.net/product-images/c4eb1549-6b5d-43ac-a068-616f6fb537d0.jpg?w=1200&q=75&format=webp", description: "A compact leather wallet that closes with a single button, small enough for a front pocket." },
    { brand: "Marc Nolan", category: "Loafers", slug: "marc-nolan-calum-penny-loafer", name: "Calum Penny Loafers", image: "https://marcnolan.com/cdn/shop/files/Black_White_Calf_05.jpg?v=1749850503&width=1000", description: "Calfskin penny loafers with a classic strap across the vamp, smart enough for tailoring and easy with denim." },
    { brand: "Cultum", category: "Shirts", slug: "cultum-pointed-collar-shirt", name: "Long Pointed Collar White Shirt", image: "https://d3sxx0v5qcg9oj.cloudfront.net/public/cropped/7828d858-f46c-4c24-86fa-a9991474423d.jpg?w=1200&q=75&format=webp", description: "A crisp white shirt with a long pointed collar that sits well open at the neck or under a coat." },
    { brand: "Axel Arigato", category: "Sneakers", slug: "axel-arigato-dice-lo-bee-bird", name: "Dice Lo Bee Bird Sneaker", image: "https://media.occtoo.com/a5fb66f4-a21f-4b8f-97f8-f0c65eaef780/84b9aeb3-6448-58d8-b730-14b457a897e8/F2528002_4.jpg?format=xl&outputFormat=webp", description: "A low-top leather sneaker on a clean cupsole, finished with the embroidered Bee Bird motif." },
    { brand: "Thursday Boots", category: "Boots", slug: "thursday-boots-cavalier", name: "Cavalier", image: "https://thursdayboots.com/cdn/shop/products/1024x1024-Men-Cavalier-Black-092121-3.4.jpg?v=1633034593&width=672", description: "A sleek black leather chelsea boot with elastic side panels, made to slip on and wear all season." },
    { brand: "Craftd London", category: "Pendants", slug: "craftd-enamel-saint-christopher-gold", name: "Enamel Saint Christopher (Gold)", image: "https://craftdlondon.com/cdn/shop/files/st-christopher-gold-close_ca30b9da-47a0-4680-84a3-9dcb4853cc50.png?v=1748525491&width=1400", description: "A gold Saint Christopher pendant with an enamel face, the traditional charm for travellers." },
    { brand: "Craftd London", category: "Bracelets", slug: "craftd-classic-cuff-3mm-gold", name: "Classic Cuff 3mm (Gold)", image: "https://craftdlondon.com/cdn/shop/files/classic-band-cuff-3mm-gold.png?v=1742477126&width=1400", description: "A slim 3mm gold cuff with a smooth polished finish, easy to stack with a watch." },
    { brand: "Craftd London", category: "Bracelets", slug: "craftd-classic-cuff-5mm-gold", name: "Classic Cuff 5mm (Gold)", image: "https://craftdlondon.com/cdn/shop/files/GOLDCUFF_1.jpg?v=1712745805&width=2000", description: "A bolder 5mm gold cuff with a smooth polished finish that holds its own on the wrist." },
    { brand: "Craftd London", category: "Rings", slug: "craftd-crown-ring-gold", name: "Crown Ring (Gold)", image: "https://craftdlondon.com/cdn/shop/files/crown-ring-gold.png?v=1788434044&width=2000", description: "A gold ring with a crown-shaped profile, a statement piece for the little or index finger." },
    { brand: "Craftd London", category: "Rings", slug: "craftd-round-band-ring-5mm-gold", name: "Round Band Ring (Gold) 5mm", image: "https://craftdlondon.com/cdn/shop/files/round-band-ring-5mm-gold.png?v=1788434038&width=2000", description: "A 5mm rounded gold band with a comfortable domed profile." },
    { brand: "Craftd London", category: "Rings", slug: "craftd-round-band-ring-3mm-gold", name: "Round Band Ring (Gold) 3mm", image: "https://craftdlondon.com/cdn/shop/files/round-band-ring-3mm-gold.png?v=1788434151&width=2000", description: "A fine 3mm rounded gold band, minimal on its own and made for stacking." },
    { brand: "Craftd London", category: "Bracelets", slug: "craftd-figaro-bracelet-5mm-gold", name: "Figaro Bracelet (Gold) 5mm", image: "https://craftdlondon.com/cdn/shop/products/CRAFTD_03_4eeb1100-7936-4005-b432-28b788dc620a.jpg?v=1620672703&width=2200", description: "A 5mm gold Figaro chain bracelet, alternating long and short links in the classic Italian pattern." }
]

const COLLECTIONS: SeedCollection[] = [
    {
        name: "Winter Tailoring",
        description: "Sharp, warm pieces for cold days in the city.",
        products: [
            { slug: "acme-cultum-double-breasted-overcoat", description: "The coat that finishes every outfit." },
            { slug: "cultum-pointed-collar-shirt", description: "Wear it buttoned up or open at the neck." },
            { slug: "marc-nolan-calum-penny-loafer", description: "Polished enough for the office." },
            { slug: "thursday-boots-cavalier", description: "For wet pavements and long walks." },
            { slug: "time-resistance-hamlet-bag", description: "Carries the day's essentials in style." }
        ]
    },
    {
        name: "Gold Details",
        description: "Small pieces of gold that finish an outfit.",
        products: [
            { slug: "craftd-enamel-saint-christopher-gold", description: "A charm to wear every day." },
            { slug: "craftd-figaro-bracelet-5mm-gold", description: "A classic chain for the wrist." },
            { slug: "craftd-classic-cuff-3mm-gold", description: "Slim enough to sit beside a watch." },
            { slug: "craftd-classic-cuff-5mm-gold", description: "A bolder cuff to wear on its own." },
            { slug: "craftd-crown-ring-gold", description: "The statement ring." },
            { slug: "craftd-round-band-ring-5mm-gold", description: "A band with some weight to it." },
            { slug: "craftd-round-band-ring-3mm-gold", description: "Stack it or wear it alone." }
        ]
    },
    {
        name: "Leather Goods",
        description: "Well-made leather that gets better with age.",
        products: [
            { slug: "time-resistance-hamlet-bag", description: "Italian leather that softens over the years." },
            { slug: "half-work-button-wallet", description: "One button keeps everything in place." },
            { slug: "marc-nolan-calum-penny-loafer", description: "Calfskin that takes a good polish." },
            { slug: "thursday-boots-cavalier", description: "A boot to wear for years." }
        ]
    },
    {
        name: "Off Duty",
        description: "Easy pieces for weekends and days off.",
        products: [
            { slug: "axel-arigato-dice-lo-bee-bird", description: "The sneaker that goes with everything." },
            { slug: "cultum-pointed-collar-shirt", description: "Sleeves rolled, collar open." },
            { slug: "half-work-button-wallet", description: "Just cards and a few notes." },
            { slug: "craftd-enamel-saint-christopher-gold", description: "Worn under an open collar." },
            { slug: "craftd-round-band-ring-3mm-gold", description: "A small detail for every day." }
        ]
    }
]

const resetRows = async () => {
    for (const collection of await CollectionsDAO.getCollections({})) {
        await CollectionsDAO.deleteCollection(collection.id)
    }
    for (const product of await ProductsDAO.getProducts({})) {
        await ProductsDAO.deleteProduct(product.id)
    }
    for (const brand of await BrandsDAO.getBrands({})) {
        await BrandsDAO.deleteBrand(brand.id)
    }
    const categories = await CategoriesDAO.getCategories({})
    for (const category of categories.sort((a, b) => { return b.id - a.id })) {
        await CategoriesDAO.deleteCategory(category.id)
    }
}

const seedBrands = async () => {
    const brandIds: Record<string, number> = {}
    for (const brand of BRANDS) {
        const data = BrandSchemas.brand.body.parse(brand)
        const result = await BrandsDAO.createBrand(data)
        brandIds[result.name] = result.id
    }
    return brandIds
}

const seedCategories = async (categories: SeedCategory[], parent_id?: number): Promise<Record<string, number>> => {
    const categoryIds: Record<string, number> = {}
    for (const { name, children } of categories) {
        const category = await CategoriesDAO.createCategory({
            name,
            parent_id
        })
        categoryIds[category.name] = category.id
        if (children) Object.assign(categoryIds, await seedCategories(children, category.id))
    }
    return categoryIds
}

const seedProducts = async (brandIds: Record<string, number>, categoryIds: Record<string, number>) => {
    const productIds: Record<string, number> = {}
    for (const { brand, category, slug, image, name, description } of PRODUCTS) {
        const data = ProductSchemas.product.body.parse({
            name,
            brand_id: brandIds[brand],
            category_id: categoryIds[category],
            description,
            image_url: image,
            url: `${BRANDS.find((seedBrand) => { return seedBrand.name === brand })!.url}/products/${slug}`
        })
        const result = await ProductsDAO.createProduct(data)
        productIds[slug] = result.id
    }
    return productIds
}

const seedCollections = async (productIds: Record<string, number>) => {
    for (const { name, description, products } of COLLECTIONS) {
        const data = CollectionSchemas.collection.body.parse({
            name,
            description
        })
        const collection = await CollectionsDAO.createCollection(data)
        for (const product of products) {
            await CollectionProductsDAO.createCollectionProduct({
                collection_id: collection.id,
                product_id: productIds[product.slug],
                description: product.description
            })
        }
    }
}

const main = async () => {
    await resetRows()
    const brandIds = await seedBrands()
    const categoryIds = await seedCategories(CATEGORIES)
    const productIds = await seedProducts(brandIds, categoryIds)
    await seedCollections(productIds)
    console.log(`Seeded ${BRANDS.length} brands, ${Object.keys(categoryIds).length} categories, ${PRODUCTS.length} products, ${COLLECTIONS.length} collections`)
    process.exit(0)
}

main()