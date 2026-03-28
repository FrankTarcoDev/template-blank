import { ConfigHeaderRegistroContabilidad } from "@contabilidad/shared/ui/header-registro-contabilidad/header-registro-contabilidad.component";

export enum LibrosContables{ 
    'REGISTRO_FACTURA' = '01',
    'REGISTRO_NOTA_CARGO' = '02',
    'REGISTRO_NOTA_CREDITO' = '03',
    'REGISTRO_COMPRAS' = '04',
    'REGISTRO_BOLETAS' = '07',
    'ASIENTO_DIARIO' = '09',
    'PLANILLA_OBREROS' = '13',
    'PLANILLA_EMPLEADOS' = '14',
    'HONORARIOS_PROFESIONALES' = '15',
    'REGISTRO_RECIBOS' = '33',
    'ASIENTO_APERTURA' = '00',
    'PROVISION_OBLIGACIONES' = '60',
    'COBRANZA_TIENDA' = '68',
    'CAJA_TIENDA' = '63',
    'INGRESO_PRODUCCION' = '87',
    'FLUJO_CAJA' = '81',
    'SALIDA_PRODUCCION' = '86',
    'REGISTRO_RETENCIONES' = '54'
}

export const librosNoRegistrables = [LibrosContables.REGISTRO_FACTURA, LibrosContables.REGISTRO_NOTA_CARGO, 
    LibrosContables.REGISTRO_NOTA_CREDITO, LibrosContables.REGISTRO_COMPRAS, LibrosContables.REGISTRO_BOLETAS, LibrosContables.HONORARIOS_PROFESIONALES,
    LibrosContables.REGISTRO_RECIBOS];

export const ID_MANTENER_ASIENTO = 'mantener-asiento'
export const ID_ASIENTO_APERTURA = 'asiento-apertura'
export const ID_REGISTRO_COMPRAS = 'registro-compras'

export const CONFIGURACION_DEFECTO_REGISTRO_CONTABILIDAD_APERTURA:ConfigHeaderRegistroContabilidad = { disabledDia:true, showBanco:false, showOperacion:false, showGirara: false, showFlujocaja: false, showUnidadNegocio:false } 