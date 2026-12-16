import { Architect } from "./Architect"
import { Commissioner } from "./Commissioner"

type Style = "CLASSICAL" | "ROMANESQUE" | "GOTHIC" | "RENAISSANCE" | "BAROQUE" | "NEOCLASSICAL" | "VICTORIAN" | "ART_DECO"

export type Architecture = {
    id: number,
    name: string,
    architect: Architect,
    commissioner: Commissioner,
    style: Style,
    erected: number // Year
}