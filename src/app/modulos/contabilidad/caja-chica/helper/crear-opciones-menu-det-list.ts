import { ESTADOS_CAJA, SITUACIONES } from "@shared/utils/general/constantes-contabilidad";
import { CabeceraCajaChica, DetalleCajaChica } from "../models/caja-chica-request";
import { DropdownOption } from "ng-components-tsi";
import { PERMISOS } from "shared-tsi";
import { IRegisterCajaChicaStore } from "../models/IRegisterCajaChicaStore";

const asientoModificable = [SITUACIONES.LIBRE, SITUACIONES.EN_PROCESO]

export interface CajaChicaDetalleFunciones {
  descontabilizar: (row: DetalleCajaChica) => void;
  contabilizar: (row: DetalleCajaChica) => void;
  modificar: (row: DetalleCajaChica) => void;
  anular: (row: DetalleCajaChica) => void;
  imprimirContabilizado: (row: DetalleCajaChica) => void;
  desvincular: (row: DetalleCajaChica) => void;
  detalleDocumento: (row: DetalleCajaChica) => void;
  adjuntos: (row: DetalleCajaChica) => void;
}

export function opcionesDetalleCajaChica(row: DetalleCajaChica, header: IRegisterCajaChicaStore, fns: CajaChicaDetalleFunciones, readonly: boolean): DropdownOption[] {
      const modificable =  asientoModificable.includes(row.situac)
      return [
        {
          icon: 'editar',
          text: 'Descontabilizar',
          property: PERMISOS.descontabilizarAsiento,
          condition: !readonly && row.situac == SITUACIONES.CONTABILIZADO && header.aprobado != ESTADOS_CAJA.APROBADO,
          action: () => fns.descontabilizar(row)
        },

        {
          icon: 'marcar',
          text: 'Contabilizar',
          property: PERMISOS.contabilizarAsiento,
          condition: !readonly && modificable,
          action: () => fns.contabilizar(row)
        },
        
        {
          icon: 'editar',
          text: 'Modificar',
          condition: !readonly && modificable,
          action: () => fns.modificar(row)
        },

        {
          icon: 'anular',
          text: 'Anular',
          condition: !readonly && modificable,
          action: () => fns.anular(row)
        },

        {
          icon: 'imprimir',
          text: 'Imprimir asiento contabilizado',
          condition: row.situac == SITUACIONES.CONTABILIZADO,
          action: () => fns.imprimirContabilizado(row)
        },

        {
          icon: 'desbloquear',
          text: 'Desvincular',
          condition:!readonly && row.situac == SITUACIONES.CONTABILIZADO && header.aprobado != ESTADOS_CAJA.APROBADO,
          action: () => fns.desvincular(row)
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