import { BrandsDAO } from "@/dao/BrandsDAO"
import { ProductsDAO } from "@/dao/ProductsDAO"
import { CollectionsDAO } from "@/dao/CollectionsDAO"
import { BrandSchemas } from "@/schemas/brands"
import { ProductSchemas } from "@/schemas/products"
import { CollectionSchemas } from "@/schemas/collections"

type SeedProduct = {
    brand: string,
    name: string,
    description: string,
    slug: string
}

type SeedCollection = {
    name: string,
    description: string,
    products: {
        slug: string,
        description: string
    }[]
}

const BRANDS = [
    { name: "Halden Studio", url: "https://halden-studio.example" },
    { name: "Marrow & Vale", url: "https://marrowandvale.example" },
    { name: "Okoro Atelier", url: "https://okoro-atelier.example" },
    { name: "Northbound Goods", url: "https://northbound-goods.example" },
    { name: "Sable Ceramics", url: "https://sable-ceramics.example" },
    { name: "Lune Optics", url: "https://lune-optics.example" }
]

const PRODUCTS: SeedProduct[] = [
    { brand: "Halden Studio", slug: "halden-overshirt", name: "Wool Overshirt", description: "Heavyweight brushed wool overshirt with horn buttons and a boxy, layered fit." },
    { brand: "Halden Studio", slug: "halden-trouser", name: "Pleated Wide Trouser", description: "Double-pleated trousers in Italian cotton twill with a relaxed wide leg." },
    { brand: "Halden Studio", slug: "halden-knit", name: "Ribbed Mock Neck Knit", description: "Fine merino rib knit with a mock neck, made to sit under tailoring." },
    { brand: "Marrow & Vale", slug: "marrow-tote", name: "Market Tote", description: "Vegetable-tanned leather tote that softens and darkens with every use." },
    { brand: "Marrow & Vale", slug: "marrow-wallet", name: "Bifold Wallet", description: "Slim bifold wallet with six card slots, hand-stitched with waxed linen thread." },
    { brand: "Marrow & Vale", slug: "marrow-belt", name: "Brass Buckle Belt", description: "Full-grain leather belt with a solid brass buckle that patinas over time." },
    { brand: "Okoro Atelier", slug: "okoro-dress", name: "Bias Cut Slip Dress", description: "Silk charmeuse slip dress cut on the bias for an easy, fluid drape." },
    { brand: "Okoro Atelier", slug: "okoro-blazer", name: "Unstructured Blazer", description: "Linen-blend blazer without shoulder padding, softly tailored for warm days." },
    { brand: "Okoro Atelier", slug: "okoro-scarf", name: "Printed Silk Scarf", description: "Hand-rolled silk twill scarf with an original abstract print." },
    { brand: "Northbound Goods", slug: "northbound-jacket", name: "Waxed Field Jacket", description: "Waxed cotton field jacket with a corduroy collar and four bellows pockets." },
    { brand: "Northbound Goods", slug: "northbound-boot", name: "Moc Toe Boot", description: "Goodyear-welted leather boot with a crepe sole, made to be resoled." },
    { brand: "Northbound Goods", slug: "northbound-pack", name: "Canvas Daypack", description: "Water-resistant canvas daypack with leather trim and a padded laptop sleeve." },
    { brand: "Sable Ceramics", slug: "sable-mug", name: "Speckled Stoneware Mug", description: "Wheel-thrown stoneware mug with a speckled matte glaze. Holds about 350ml." },
    { brand: "Sable Ceramics", slug: "sable-vase", name: "Bud Vase Set", description: "Set of three small bud vases in complementary glazes." },
    { brand: "Sable Ceramics", slug: "sable-plate", name: "Dinner Plate", description: "Wide-rimmed stoneware dinner plate with a satin white glaze." },
    { brand: "Lune Optics", slug: "lune-round", name: "Round Acetate Frames", description: "Handmade round acetate frames in tortoiseshell with keyhole bridges." },
    { brand: "Lune Optics", slug: "lune-sun", name: "Square Sunglasses", description: "Square sunglasses with polarized green lenses and a matte black frame." },
    { brand: "Lune Optics", slug: "lune-case", name: "Leather Glasses Case", description: "Hard-shell glasses case wrapped in pebbled leather with a soft suede lining." }
]

const COLLECTIONS: SeedCollection[] = [
    {
        name: "Autumn Layers",
        description: "Pieces made for cold mornings and warm afternoons.",
        products: [
            { slug: "halden-overshirt", description: "The layer that goes over everything." },
            { slug: "halden-knit", description: "Fits under the overshirt without bulk." },
            { slug: "northbound-jacket", description: "Built for rain and wind." },
            { slug: "northbound-boot", description: "Ready for wet leaves and long walks." }
        ]
    },
    {
        name: "Everyday Carry",
        description: "Small, useful things that last.",
        products: [
            { slug: "marrow-wallet", description: "Thin enough for a front pocket." },
            { slug: "marrow-tote", description: "Holds a laptop and a day's errands." },
            { slug: "northbound-pack", description: "For days that need more room." },
            { slug: "lune-case", description: "Keeps frames safe in any bag." }
        ]
    },
    {
        name: "Slow Living at Home",
        description: "Handmade objects for the table and shelf.",
        products: [
            { slug: "sable-mug", description: "The morning coffee mug." },
            { slug: "sable-plate", description: "Simple enough for any meal." },
            { slug: "sable-vase", description: "One stem in each is all it takes." }
        ]
    },
    {
        name: "Summer Wardrobe",
        description: "Light fabrics and easy shapes for warm weather.",
        products: [
            { slug: "okoro-dress", description: "Silk that moves in the heat." },
            { slug: "okoro-blazer", description: "Tailoring that stays cool." },
            { slug: "okoro-scarf", description: "Wear it in your hair or on a bag." },
            { slug: "lune-sun", description: "Polarized lenses for bright days." },
            { slug: "halden-trouser", description: "Wide legs let the air through." }
        ]
    }
]

const seedBrands = async () => {
    const brandIds: Record<string, number> = {}
    for (const brand of BRANDS) {
        const data = BrandSchemas.brand.body.parse(brand)
        const [existing] = await BrandsDAO.getBrands({ url: data.url })
        const result = existing ?? await BrandsDAO.createBrand(data)
        brandIds[result.name] = result.id
    }
    return brandIds
}

const seedProducts = async (brandIds: Record<string, number>) => {
    const productIds: Record<string, number> = {}
    for (const { brand, slug, name, description } of PRODUCTS) {
        const data = ProductSchemas.product.body.parse({
            name,
            brand_id: brandIds[brand],
            description,
            image_url: `https://picsum.photos/seed/${slug}/800/1000`,
            url: `${BRANDS.find((seedBrand) => { return seedBrand.name === brand })!.url}/products/${slug}`
        })
        const [existing] = await ProductsDAO.getProducts({ url: data.url })
        const result = existing ?? await ProductsDAO.createProduct(data)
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
        const [existing] = await CollectionsDAO.getCollections({ name: data.name })
        if (existing) continue
        const collection = await CollectionsDAO.createCollection(data)
        await CollectionsDAO.addProducts(collection.id, products.map(({ slug, description }) => {
            return {
                productId: productIds[slug],
                description
            }
        }))
    }
}

const main = async () => {
    const brandIds = await seedBrands()
    const productIds = await seedProducts(brandIds)
    await seedCollections(productIds)
    console.log(`Seeded ${BRANDS.length} brands, ${PRODUCTS.length} products, ${COLLECTIONS.length} collections`)
    process.exit(0)
}

main()