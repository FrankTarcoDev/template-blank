import { renderClaseCliente, renderCodigoCliente } from "@shared/utils/general/render-table";
import { FORM_MANTENIMIENTO_CLASE } from "./configuracion-mantenimiento-clase";
import { FORM_MANTENIMIENTO_CODIGO } from "./configuracion-mantenimiento-codigo";
import { dataTableMantenimientoClaseCliente, dataTableMantenimientoCodigosCliente } from "./datatable";

export enum CLASECODIGO {
    CLASE = 1,
    CODIGO = 2
}

const mapFormularios = {
    [CLASECODIGO.CLASE]: FORM_MANTENIMIENTO_CLASE,
    [CLASECODIGO.CODIGO]: FORM_MANTENIMIENTO_CODIGO
}

const mapTitulosForm = {
    [CLASECODIGO.CLASE]: "clase de interlocutor",
    [CLASECODIGO.CODIGO]: "código de clase de interlocutor"
}

export const mapRenderClaseCodigo = {
    [CLASECODIGO.CLASE]: [renderClaseCliente],
    [CLASECODIGO.CODIGO]: [renderCodigoCliente]
}

export const mapTableHeaderClaseCodigo = {
    [CLASECODIGO.CLASE]: dataTableMantenimientoClaseCliente,
    [CLASECODIGO.CODIGO]: dataTableMantenimientoCodigosCliente
}

export const dataTabClaseCodigo = {
    clase: { title: 'Clases', active: CLASECODIGO.CLASE },
    codigo: { title: 'Codigos', active: CLASECODIGO.CODIGO }
}

export function getFormularioClaseCodigo(usecase: CLASECODIGO) {
    return mapFormularios[usecase]
}

export function getTitleModalClaseCodigo(usecase: CLASECODIGO) {
    return mapTitulosForm[usecase]
}