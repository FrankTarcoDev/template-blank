import { DropdownOption } from "ng-components-tsi";
import { FACTORES, PERMISOS } from "shared-tsi";
import { ESTADOS_CAJA, SITUACIONES } from "../../../../shared/utils/general/constantes-contabilidad";
import { CajaChicaContableResponse } from "../models/caja-chica-contable-response";

const asientoModificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]

export interface CajaChicaFunciones {
  descontabilizar: (row: CajaChicaContableResponse) => void;
  anular: (row: CajaChicaContableResponse) => void;
  modificar: (row: CajaChicaContableResponse) => void;
  aprobar: (row: CajaChicaContableResponse) => void;
  imprimirContabilizado: (row: CajaChicaContableResponse) => void;
  imprimirCaja: (row: CajaChicaContableResponse) => void;
  historial: (row: CajaChicaContableResponse) => void;
  detalleDocumento: (row: CajaChicaContableResponse) => void;
  flujoCaja: (row: CajaChicaContableResponse) => void;
  adjuntos: (row: CajaChicaContableResponse) => void;
}

export function opcionesCajaChica(row: CajaChicaContableResponse, fns: CajaChicaFunciones): DropdownOption[] {
      return [
        {
          icon: 'editar',
          text: 'Descontabilizar',
          property: PERMISOS.descontabilizarAsiento,
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.descontabilizar(row)
        },

        {
          icon: 'anular',
          text: 'Anular',
          condition: asientoModificable.includes(row.situac),
          action: () => fns.anular(row)
        },

        {
          icon: 'editar',
          text: 'Modificar',
          condition: asientoModificable.includes(row.situac),
          action: () => fns.modificar(row)
        },

        {
          icon: 'aprobar',
          text: 'Aprobar / Desaprobar',
          condition: asientoModificable.includes(row.situac) && row.aprobado == ESTADOS_CAJA.EN_RENDICION,
          action: () => fns.aprobar(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir asiento contabilizado',
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.imprimirContabilizado(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir caja chica',
          condition: row.aprobado != ESTADOS_CAJA.EN_SOLICITUD,
          action: () => fns.imprimirCaja(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Historial de aprobación',
          action: () => fns.historial(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Ver detalle de documento',
          condition: row.aprobado != ESTADOS_CAJA.EN_SOLICITUD,
          action: () => fns.detalleDocumento(row)
        },
        {
          icon: 'trazabilidad',
          text: 'Flujo de caja',
          factor: FACTORES.tieneFlujoDeCaja,
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.flujoCaja(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Documentos adjuntos',
          action: () => fns.adjuntos(row)
        },
      ]
    }