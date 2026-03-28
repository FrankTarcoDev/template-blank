import { DropdownOption } from "ng-components-tsi";

export function opcionesGuiasRemision(row: any, fns: any): DropdownOption[] {
  return [
    {
      icon: 'trazabilidad',
      text: 'Venta de articulo por cliente',
      action: () => fns.articuloPorCliente(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Información de articulo',
      action: () => fns.infoArticulo(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Replicar registro',
      action: () => fns.replicarRegistro(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Cambio masivo de precios',
      action: () => fns.cambioMasivoPrecios(row)
    }
  ];
}
export function opcionesGuiasRemisionIngreso(row: any, fns: any): DropdownOption[] {
  return [
    {
      icon: 'trazabilidad',
      text: 'Venta de articulo por cliente',
      action: () => fns.articuloPorCliente(row)
    }
  ];
}