import { LibroContable } from "@contabilidad/configuracion/libros-contables/models/libro-contable.model";
import { validaArray } from "shared-tsi";

export function LibroResolver(libro:string, lista:LibroContable[]) {
    if(!validaArray(lista)) return []
    return lista.filter(l => l.codlib == libro)
}