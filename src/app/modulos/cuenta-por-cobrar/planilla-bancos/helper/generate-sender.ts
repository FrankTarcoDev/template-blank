import { CabeceraPlanilla } from '@cuentas-cobrar/planilla-shared/models/datasender';
import { SesionService } from 'core-tsi';
import { PlanillaBancosRequest } from '../models/planilla-bancos.request';
import { crearFecha } from '@cuentas-cobrar/planilla/cobranza/utils/funciones';
import { PlanillaBancoTipo } from '../utils/constantes';
import { DetalleCuentaCobrar, DetalleDeposito } from '@cuentas-cobrar/planilla/cobranza/models/planilla-cobranza.request';
import { map } from 'rxjs';
import { DetalleLetra } from '@cuentas-cobrar/planilla/canjes-refinanciaciones/models/planilla-canjes.request';
import { PlanillaBancosParams } from '../models/planilla-bancos-params';

function buildBaseCabecera(
  cabecera: CabeceraPlanilla,
  sesion: SesionService,
): CabeceraPlanilla {
  return {
    codsuc: sesion.getSucursalSelected(),
    concep: cabecera.concep,
    dia: cabecera.dia,
    femisi: crearFecha(cabecera.periodo, cabecera.mes, cabecera.dia),
    libro: cabecera.libro,
    periodo: cabecera.periodo,
    situac: cabecera.situac,
    mes: cabecera.mes,
    tipcam: cabecera.tipcam,
    tipmon: cabecera.moneda,
    secuencia: cabecera.asiento ?? 0,
  };
}
function buildCabeceraEnvioDocumentos(cabecera: CabeceraPlanilla, sesion: SesionService): CabeceraPlanilla {
   return {
        ...buildBaseCabecera(cabecera, sesion),
        codcob: cabecera.codcob,
        conpag: cabecera.conpag
   }
}
function buildCabeceraIngresoDocumentos(cabecera: CabeceraPlanilla, sesion: SesionService): CabeceraPlanilla {
   return {
        ...buildBaseCabecera(cabecera, sesion),
        codcob: cabecera.codcob
   }
}
function buildCabeceraRenovacion(cabecera: CabeceraPlanilla, sesion: SesionService): CabeceraPlanilla {
    return {
          ...buildBaseCabecera(cabecera, sesion),
          tippla: cabecera.libro == '12' ? 111: 113
     }
}
type CabeceraBuilder = (
  cabecera: CabeceraPlanilla,
  sesion: SesionService
) => CabeceraPlanilla;
const buildCabeceraPlanillaBancos: Partial<Record<PlanillaBancoTipo, CabeceraBuilder>> = {
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: buildCabeceraEnvioDocumentos,
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: buildCabeceraIngresoDocumentos,
  [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: buildBaseCabecera,
  [PlanillaBancoTipo.PROTESTO]: buildBaseCabecera,
  [PlanillaBancoTipo.CANCELACION_DESCUENTO]: buildBaseCabecera,
  [PlanillaBancoTipo.CARGO_DOCUMENTO]: buildBaseCabecera,
  [PlanillaBancoTipo.RENOVACION]: buildCabeceraRenovacion
}

export function generateSenderPlanillaBancos(
  data: CabeceraPlanilla,
  sesion: SesionService,
  tipo: PlanillaBancoTipo,
  dataDocumento: DetalleCuentaCobrar[]
): PlanillaBancosRequest {
    const cabecera = buildCabeceraPlanillaBancos[tipo](data, sesion)
    return {
      cabecera,
      doc_cliente: dataDocumento.map(deposito => ({
        ...deposito,
        ...(mapTipcanPlanilla[tipo] && { tipcan: mapTipcanPlanilla[tipo] })
      }))
    }
}
const mapTipcanPlanilla = {
  [PlanillaBancoTipo.PROTESTO]: 58,
  [PlanillaBancoTipo.CARGO_DOCUMENTO]:57
}
export function generateSenderPlanillaBancosIngreso(
  data: CabeceraPlanilla,
  sesion: SesionService,
  tipo: PlanillaBancoTipo,
  dataDocumento: DetalleCuentaCobrar[],
  dataDeposito: DetalleDeposito[]
): PlanillaBancosRequest {
    const cabecera = buildCabeceraPlanillaBancos[tipo](data, sesion)
    return {
      cabecera,
      doc_cliente: dataDocumento.map(deposito => ({
        ...deposito,
        ...(mapTipcanPlanilla[tipo] && { tipcan: mapTipcanPlanilla[tipo] })
      })),
      depositos: dataDeposito
    }
  }
export function generateSenderPlanillaBancosCargo(
  data: CabeceraPlanilla,
  sesion: SesionService,
  tipo: PlanillaBancoTipo,
  dataDocumento: DetalleCuentaCobrar[],
  dataDeposito: DetalleDeposito[]
): PlanillaBancosRequest {
    const cabecera = buildCabeceraPlanillaBancos[tipo](data, sesion)
    return {
      cabecera,
      doc_cliente: dataDocumento.map(deposito => ({
        ...deposito,
        ...(mapTipcanPlanilla[tipo] && { tipcan: mapTipcanPlanilla[tipo] })
      })),
      cargos: dataDeposito
    }
}
export function generateSenderPlanillaBancosRenovacion(
  data: CabeceraPlanilla,
  sesion: SesionService,
  tipo: PlanillaBancoTipo,
  dataDocumento: DetalleCuentaCobrar[],
  dataLetra: DetalleLetra[]
): PlanillaBancosRequest {
    const cabecera = buildCabeceraPlanillaBancos[tipo](data, sesion)
    return {
      cabecera,
      doc_cliente: dataDocumento.map(doc => ({
        ...doc,refere01: doc.doccan})),
      doc_letras: dataLetra.map(letra => ({
        ...letra,
        coddoc: data.concep
      }))
    }
}
export const GENERIC_SENDER_PLANILLA_BANCOS = (data: CabeceraPlanilla, sesion: SesionService,tipo: PlanillaBancoTipo,params:PlanillaBancosParams) => ({
  [PlanillaBancoTipo.ENVIO_DOCUMENTOS]: generateSenderPlanillaBancos(data, sesion, tipo, params.detalleCuentaCobrar),
  [PlanillaBancoTipo.INGRESO_DOCUMENTOS]: generateSenderPlanillaBancosIngreso(data, sesion, tipo, params.detalleCuentaCobrar, params.detalleDeposito),
  [PlanillaBancoTipo.RETIRO_DOCUMENTOS]: generateSenderPlanillaBancos(data, sesion, tipo, params.detalleCuentaCobrar),
  [PlanillaBancoTipo.PROTESTO]: generateSenderPlanillaBancos(data, sesion, tipo, params.detalleCuentaCobrar),
  [PlanillaBancoTipo.CANCELACION_DESCUENTO]: generateSenderPlanillaBancos(data, sesion, tipo, params.detalleCuentaCobrar),
  [PlanillaBancoTipo.CARGO_DOCUMENTO]: generateSenderPlanillaBancosCargo(data, sesion, tipo, params.detalleCuentaCobrar, params.detalleDeposito),
  [PlanillaBancoTipo.RENOVACION]: generateSenderPlanillaBancosRenovacion(data, sesion, tipo, params.detalleCuentaCobrar, params.detalleLetra)
})
