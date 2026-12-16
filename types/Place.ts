export type Place = {
    id: number,
    name: string,
    cordinates: {
        latitude: number,
        longatude: number
    },
    hours: {
        sunday: Hours[],
        monday: Hours[],
        tuesday: Hours[],
        wednesday: Hours[],
        thursday: Hours[],
        friday: Hours[],
        saturday: Hours[]
    },
    url: string // Website
}

type Hours = {
    opens: number, // Hour 0-23
    closes: number // Hour 0-23
}