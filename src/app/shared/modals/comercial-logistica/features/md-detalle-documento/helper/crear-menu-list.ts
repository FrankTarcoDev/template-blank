import { DocumentoResponse } from '@shared/models/detalle-documento/documento-response.model';
import { DropdownOption } from 'ng-components-tsi';

export function opcionesDropdownPDF(documento: DocumentoResponse, fns: any): DropdownOption[] {
  return [
    {
      icon: 'visar',
      text: 'Actualizar CDR',
      condition: documento.situacfe != 0,
      action: () => fns.actualizarCDR(),
    },
    {
      icon: 'descargar',
      text: 'Descargar XML',
      condition: documento.situacfe != 0,
      action: () => fns.descargarXML(),
    },
    {
      icon: 'descargar',
      text: 'Descargar CDR',
      condition: documento.situacfe != 0,
      action: () => fns.descargarCDR(),
    },
    {
      icon: 'correo',
      text: 'Enviar por correo',
      condition: (documento.situacfe != 0 && documento.situac == 'F' && documento.tipdoc != 41),
      action: () => fns.enviarPorCorreo(),
    },
    {
      icon: 'imprimir',
      text: 'Descargar PDF',
      action: () => fns.descargarPDF(),
    },
  ];
}
export function opcionesDropdownContabilidad(fns: any): DropdownOption[] {
  return [
    {
      icon: 'imprimir',
      text: 'Imprimir asiento en proceso',
      action: () => fns.imprimirAsientoEnProceso(),
    },
    {
      icon: 'imprimir',
      text: 'Imprimir asiento contabilizado',
      action: () => fns.imprimirAsientoContabilizado(),
    },
    {
      icon: 'trazabilidad',
      text: 'Contabilizar',
      action: () => fns.contabilizar(),
    }
  ];
}
