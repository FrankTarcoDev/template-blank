import { DropdownOption } from "ng-components-tsi";
import { MantenerAsientoResponse } from "../../mantener-asiento/models/mantener-asiento-response";
import { FACTORES, PERMISOS, validarVacioAndNull } from "shared-tsi";
import { SITUACIONES } from "../../../../shared/utils/general/constantes-contabilidad";

const asientoModificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]

export interface MantenerAsientoFunciones {
  descontabilizar: (row: MantenerAsientoResponse) => void;
  anular: (row: MantenerAsientoResponse) => void;
  modificar: (row: MantenerAsientoResponse) => void;
  imprimirContabilizado: (row: MantenerAsientoResponse) => void;
  imprimirProceso: (row: MantenerAsientoResponse) => void;
  exportarAsiento: (row: MantenerAsientoResponse) => void;
  exportarDesglozado: (row: MantenerAsientoResponse) => void;
  eliminarRelacion: (row: MantenerAsientoResponse) => void;
  flujoCaja: (row: MantenerAsientoResponse) => void;
}

export function opcionesMantenerAsiento(row: MantenerAsientoResponse, fns: MantenerAsientoFunciones): DropdownOption[] {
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
          icon: 'imprimir',
          text: 'Imprimir asiento contabilizado',
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.imprimirContabilizado(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir asiento proceso',
          action: () => fns.imprimirProceso(row)
        },

        {
          icon: 'descargar',
          text: 'Exportar detalle del asiento',
          action: () => fns.exportarAsiento(row)
        },

        {
          icon: 'descargar',
          text: 'Exportar detalle del asiento desglozado',
          action: () => fns.exportarDesglozado(row)
        },

        {
          icon: 'anular',
          text: 'Eliminar relación cheque',
          condition: row.situac == SITUACIONES.ANULADO && validarVacioAndNull(row.referencia),
          action: () => fns.eliminarRelacion(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Flujo de caja',
          factor: FACTORES.tieneFlujoDeCaja,
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.flujoCaja(row)
        },
      ]
    }