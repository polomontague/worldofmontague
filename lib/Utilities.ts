export const Utilities = {
    createSlug: (name: string, id: number) => {
        return `${name.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').split(/\s+/).join("-")}-${id}`
    },
    getIdFromSlug: (slug: string): number => {
        const match = slug.match(/-(\d+)$/)
        return match ? Number(match[1]) : NaN
    }
}