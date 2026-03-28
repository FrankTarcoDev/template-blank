import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { SITUACIONES } from "../../../../shared/utils/general/constantes-contabilidad";
import { RegistroComprasResponse } from "../models/registro-compras-response";

const asientoModificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]

export interface RegistroComprasFunciones {
  descontabilizar: (row: RegistroComprasResponse) => void;
  contabilizar: (row: RegistroComprasResponse) => void;
  modificar: (row: RegistroComprasResponse) => void;
  anular: (row: RegistroComprasResponse) => void;
  imprimirContabilizado: (row: RegistroComprasResponse) => void;
  imprimirCajaRendicion: (row: RegistroComprasResponse) => void;
  detalleDocumento: (row: RegistroComprasResponse) => void;
  auditoria: (row: RegistroComprasResponse) => void;
  adjuntos: (row: RegistroComprasResponse) => void;
}

export function opcionesRegistroCompras(row: RegistroComprasResponse, fns: RegistroComprasFunciones): DropdownOption[] {
      const modificable =  asientoModificable.includes(row.situac) && !row.doccaja
      const tipoCaja = row.tipcaja == 605 ? 'rendición' : 'caja chica'
      return [
        {
          icon: 'editar',
          text: 'Descontabilizar',
          property: PERMISOS.descontabilizarAsiento,
          condition: row.situac == SITUACIONES.CONTABILIZADO && !row.doccaja,
          action: () => fns.descontabilizar(row)
        },

        {
          icon: 'marcar',
          text: 'Contabilizar',
          property: PERMISOS.contabilizarAsiento,
          condition: modificable,
          action: () => fns.contabilizar(row)
        },
        
        {
          icon: 'editar',
          text: 'Modificar',
          condition: modificable,
          action: () => fns.modificar(row)
        },

        {
          icon: 'anular',
          text: 'Anular',
          condition: modificable,
          action: () => fns.anular(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir asiento contabilizado',
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.imprimirContabilizado(row)
        },

        {
          icon: 'imprimir',
          text: `Imprimir ${tipoCaja}`,
          condition: row.situac != SITUACIONES.ANULADO && row.doccaja > 0,
          action: () => fns.imprimirCajaRendicion(row)
        },

        {
          icon: 'buscar',
          text: 'Ver auditoría',
          action: () => fns.auditoria(row)
        },

        {
          icon: 'trazabilidad',
          text: 'Ver detalle de documento',
          action: () => fns.detalleDocumento(row)
        },
        {
          icon: 'trazabilidad',
          text: 'Documentos adjuntos',
          action: () => fns.adjuntos(row)
        },
      ]
    }