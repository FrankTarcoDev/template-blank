import { PlanCuentas } from "@plan-cuentas/models/plan-cuentas-model";
import { Cobradores, Direcciones, Transportista, Vehiculo } from "../../models/general/recursos.model";
import { TProyectos } from "@contabilidad/configuracion/proyectos/models/TProyectos.model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { SubcentroCosto } from "@archivos/subcentro-costo/models/subcentro-costo.model";
import { CuentaAlternativa } from "@archivos/plan-cuentas/models/plan-cuentas-detalle";
import { EtiquetaArticulo } from "@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model";
import { FlujoCaja } from "@configuracion/flujo-caja/models/flujo-caja.model";
import { UnidadNegocio } from "@configuracion/unidad-negocio/models/unidad-negocio.model";
import { Contacto } from "@archivos/contacto/models/contacto.model";


export function filtroCliente(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codcli ?? '').toString().includes(filtro) ||
            (item.razonc ?? '').toLowerCase().includes(filtro) ||
            (item.nombresCompletos ?? '').toLowerCase().includes(filtro) ||
            (item.tidentNombre ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroProveedor(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codpro ?? '').toString().includes(filtro) ||
            (item.razonc ?? '').toLowerCase().includes(filtro)
    })
}


export function filtroTransportista(data: Transportista[], filtro: string) {
    return data.filter(item => {
        return (item.codtra ?? '').toString().includes(filtro) ||
            (item.razonc ?? '').toLowerCase().includes(filtro) ||
            (item.ruc ?? '').toLowerCase().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro) ||
            (item.domici ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroDirecciones(data: Direcciones[], filtro: string) {
    return data.filter(item => {
        return (item.codenv ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro) ||
            (item.direc1 ?? '').toLowerCase().includes(filtro) ||
            (item.ubigeo ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroArticulos(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codart ?? '').toLowerCase().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro) ||
            (item.coduni ?? '').toLowerCase().includes(filtro)
    })
}


export function filtroCuentas(data: PlanCuentas[], filtro: string) {
    return data.filter(item => {
        return (item.cuenta ?? '').toLowerCase().includes(filtro) ||
            (item.nombre ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroCobradores(data: Cobradores[], filtro: string) {
    return data.filter(item => {
        return (item.codcob ?? '').toString().includes(filtro) ||
            (item.nomcob ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroVehiculo(data: Vehiculo[], filtro: string) {
    return data.filter(item => {
        return (item.codveh ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroProyecto(data: TProyectos[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroCentroCosto(data: CentroCostoResponse[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroSubCentroCosto(data: SubcentroCosto[], filtro: string) {
    return data.filter(item => {
        return (item.codcli ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroCuentasAlternativas(data: CuentaAlternativa[], filtro: string) {
    return data.filter(item => {
        return (item.cuenta ?? '').toLowerCase().includes(filtro) ||
            (item.descodigo ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroPersonal(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroTipoAfectacion(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.tipafec ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })  
}
export function filtroEtiquetas(data: EtiquetaArticulo[], filtro: string) {
    return data.filter(item => {
        return (item.ETIQUETA ?? '').toLowerCase().includes(filtro) ||
            (item.OPNUMDOC ?? '').toLowerCase().includes(filtro) ||
            (item.CODUNI ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroCodigosClase(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descodigo ?? '').toLowerCase().includes(filtro)
    })  
}

export function filtroFlujoCaja(data: FlujoCaja[], filtro: string) {
    return data.filter(item => {
        return (item.codflu ?? '').toString().includes(filtro) ||
            (item.tipo ?? '').toLowerCase().includes(filtro) ||
            (item.subtipo ?? '').toLowerCase().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })  
}

export function filtroUnidadNegocio(data: UnidadNegocio[], filtro: string) {
    return data.filter(item => {
        return (item.coduni ?? '').toString().includes(filtro) ||
            (item.tipo ?? '').toLowerCase().includes(filtro) ||
            (item.subtipo ?? '').toLowerCase().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })  
}

export function filtroGenerico(data: {codigo:any, descri:string}[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })  
}

export function filtroAlmacen(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codalm ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroMoneda(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codmon ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroVendedor(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codven ?? '').toString().includes(filtro) ||
            (item.descven ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroSucursal(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codsuc ?? '').toString().includes(filtro) ||
            (item.sucursal ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroLugarEmision(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codemi ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroTipoInventario(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.tipinv ?? '').toString().includes(filtro) ||
            (item.dtipinv ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroUnidadMedida(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.coduni ?? '').toString().includes(filtro) ||
            (item.desuni ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroTituloLista(data: any[], filtro: string) {
   return data.filter(item => {
        return (item.codtit ?? '').toString().includes(filtro) ||
            (item.titulo ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroCondicionPagoCliente(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codpag ?? '').toString().includes(filtro) ||
            (item.despag ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroTiposCliente(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroClasesMercaderia(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroEntidadesFinancieras(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroTipoCuentasEntidadFinanciera(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.codigo ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroDocumentosCobranza(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.tipdoc ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}
export function filtroTiposDocumentos(data: any[], filtro: string) {
    return data.filter(item => {
        return (item.tipdoc ?? '').toString().includes(filtro) ||
            (item.descri ?? '').toLowerCase().includes(filtro)
    })
}

export function filtroContactos(data: Contacto[], filtro: string) {
    return data.filter(item => {
        return (item.codcont ?? '').toString().includes(filtro) ||
            (item.nomcont ?? '').toLowerCase().includes(filtro) ||
            (item.email ?? '').toLowerCase().includes(filtro)
    })
}