import { DropdownOption } from 'ng-components-tsi';

export function opcionesOpProduccion(row: any, fns: any): DropdownOption[] {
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
      text: 'Clases',
      action: () => fns.clases(row)
    },
    {
      icon: 'trazabilidad',
      text: 'Cambio masivo de precios',
      action: () => fns.cambioMasivoPrecios(row)
    }
  ];
}
export function opcionesOrdenesPedido(row: any, fns: any): DropdownOption[] {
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
