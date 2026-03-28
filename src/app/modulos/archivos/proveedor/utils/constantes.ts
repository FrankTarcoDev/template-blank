import { urlErp } from "@shared/utils/general/url";
import { dataTableProveedorClasesArticulo, dataTableProveedorDefectoCompras } from "@proveedor/utils/datatable";

export enum DETALLE_PROVEEDOR {
    CLASE_ARTICULLO = 1,
    REGISTRO_COMPRAS = 2
}

export enum DEFECTOS_COMPRAS_PROVEEDOR {
    BIEN_SERVICIO = 1,
    MOTIVO = 2,
    REGIMEN = 3,
    CONCEPTO = 4,
    CUENTA_GASTO = 5,
    CENTRO_COSTO = 6,
    SUBCENTRO_COSTO = 7,
    PROYECTO = 8,
    MONEDA_REGISTRO_MANUAL = 9,

}

export const proveedorClaseArticuloList = [
    { clase: 1, descri: 'Calidad' },
    { clase: 2, descri: 'Color' }
]

export const claseDefectoComprasList = [
    { clase: 1, descri: 'Bien y servicio' },
    { clase: 2, descri: 'Motivo' },
    { clase: 4, descri: 'Concepto' },
    { clase: 5, descri: 'Cuenta de Gasto' },
    { clase: 9, descri: 'Moneda - Reg. Manual' },
    { clase: 3, descri: 'Regimen - Reg. Manual' }
]


export const mapTableHeaderProveedor = {
    [DETALLE_PROVEEDOR.CLASE_ARTICULLO]: dataTableProveedorClasesArticulo,
    [DETALLE_PROVEEDOR.REGISTRO_COMPRAS]: dataTableProveedorDefectoCompras
}

const mapPathDetalleProveedor = {
    [DETALLE_PROVEEDOR.CLASE_ARTICULLO]: `${urlErp}/cliente-articulo-clase`,
    [DETALLE_PROVEEDOR.REGISTRO_COMPRAS]: `${urlErp}/cliente-compr010`
}

export function getPathDetalleProveedor(key: DETALLE_PROVEEDOR) {
    return mapPathDetalleProveedor[key];
}