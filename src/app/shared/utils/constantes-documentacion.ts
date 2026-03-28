import { LOGISTICA_DOCS } from "modulos/logistica/documentacion";

export type DocEntry = [string, () => Promise<any>]

export const DOCUMENTACION_GLOBAL: DocEntry[] = [
    ...LOGISTICA_DOCS
]