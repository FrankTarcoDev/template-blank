import { DropdownOption } from "ng-components-tsi";
import { DocumentosPendientesResponse } from "../models/documentos-pendientes-response";

export interface DocumentosPendientesFunciones {
  imprimir: (row: DocumentosPendientesResponse) => void;
  trazabilidad: (row: DocumentosPendientesResponse) => void;
  cobranza: (row: DocumentosPendientesResponse) => void;
  seguimiento: (row: DocumentosPendientesResponse) => void;
}

export interface EstadoCuentaPDFFunciones {
  garantia: () => void;
  representanteLegal: () => void;
}

export interface DocumentosCanceladosFunciones {
  documento: () => void;
  cancelacion: () => void;
  vendedor: () => void;
}


export function opcionesDocumentosPendientes(row:DocumentosPendientesResponse, fns: DocumentosPendientesFunciones): DropdownOption[] {
  return [
    {
        icon: 'imprimir',
        text: 'Imprimir',
        action: () => fns.imprimir(row)
      },
      {
        icon: 'trazabilidad',
        text: 'Detalles',
        action: () =>  fns.trazabilidad(row)
      },
      {
        icon: 'nocancelar',
        text: 'Gestión de cobranza',
        action: () => fns.cobranza(row)
      },
      {
        icon: 'lista',
        text: 'Historial de seguimiento de cobranza',
        action: () => fns.seguimiento(row)
      }
  ]
}
export function opcionesDocumentoPendiente(row:DocumentosPendientesResponse, fns: DocumentosPendientesFunciones): DropdownOption[] {
  return [
      {
        icon: 'trazabilidad',
        text: 'Detalles',
        action: () =>  fns.trazabilidad(row)
      },
      {
        icon: 'nocancelar',
        text: 'Gestión de cobranza',
        action: () => fns.cobranza(row)
      },
      {
        icon: 'lista',
        text: 'Historial de seguimiento de cobranza',
        action: () => fns.seguimiento(row)
      }
  ]
}

export function opcionesEstadoCuentaPDF(fns: EstadoCuentaPDFFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Pendientes con garantía',
      action: () => fns.garantia()
    },
    {
      icon: 'imprimir',
      text: 'Pendientes con representante legal',
      action: () => fns.representanteLegal()
    }
  ]
}

export function opcionesDocumentosCancelados(fns: DocumentosCanceladosFunciones): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Por tipo de documento',
      action: () => fns.documento()
    },
    {
      icon: 'imprimir',
      text: 'Por tipo de cancelación',
      action: () => fns.cancelacion()
    },
    {
      icon: 'imprimir',
      text: 'Por vendedor',
      action: () => fns.vendedor()
    }
  ]
}

