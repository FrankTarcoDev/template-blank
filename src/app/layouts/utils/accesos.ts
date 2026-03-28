

export enum ACCESS_OPTION {
  TIPO_CAMBIO = 'Tipo de cambio',
  ARTICULO = 'Artículo',
  PROVEEDOR = 'Proveedor',
  CLIENTE = 'Cliente',
  TRANSPORTISTA = 'Transportista',
  PLAN_CUENTAS = 'Plan de cuentas',
  SUBCENTRO_COSTO = 'Subcentro de costo',
  CONTACTOS = 'Contactos',
  ARTICULOS = 'Artículos',
  PROVEEDORES = 'Proveedores',
  CLIENTES = 'Clientes',
  ARTICULOS_ALMACEN = 'Artículos por almacén',
  ARTICULOS_ALMACENES = 'Artículos por almacenes',
  KARDEX_ARTICULO = 'Kardex por artículo',
  ETIQUETAS = 'Etiquetas',
  ETIQUETAS_RESUMIDA = 'Etiquetas resumida',
  ESTADO_CUENTA_CLIENTES = 'Estado de cuenta de clientes',
  ESTADO_CUENTA_PROVEEDORES = 'Estado de cuenta de proveedores',
  DOCUMENTOS_COBRAR = 'Documentos por cobrar'
}

export function optionsValidos(accesos: any[], usecase: string): boolean {
  const codigo = mapAccessOptions[usecase]
  return accesos.some(acc => acc.codacc == codigo)
}

export function accesoTitle(usecase: ACCESS_OPTION): string {
  return `AccesoID: 0-${mapAccessOptions[usecase]}`
}

const mapAccessOptions: Record<ACCESS_OPTION, number> = {
  [ACCESS_OPTION.TIPO_CAMBIO]: 3,
  [ACCESS_OPTION.ARTICULO]: 103,
  [ACCESS_OPTION.PROVEEDOR]: 203,
  [ACCESS_OPTION.CLIENTE]: 303,
  [ACCESS_OPTION.TRANSPORTISTA]: 13,
  [ACCESS_OPTION.PLAN_CUENTAS]: 104,
  [ACCESS_OPTION.SUBCENTRO_COSTO]: 105,
  [ACCESS_OPTION.CONTACTOS]: 303,
  [ACCESS_OPTION.ARTICULOS]: 103,
  [ACCESS_OPTION.PROVEEDORES]: 203,
  [ACCESS_OPTION.CLIENTES]: 303,
  [ACCESS_OPTION.ARTICULOS_ALMACEN]: 103,
  [ACCESS_OPTION.ARTICULOS_ALMACENES]: 103,
  [ACCESS_OPTION.KARDEX_ARTICULO]: 5100502,
  [ACCESS_OPTION.ETIQUETAS]: 5100503,
  [ACCESS_OPTION.ETIQUETAS_RESUMIDA]: 5100503,
  [ACCESS_OPTION.ESTADO_CUENTA_CLIENTES]: 5100501,
  [ACCESS_OPTION.ESTADO_CUENTA_PROVEEDORES]: 5100501,
  [ACCESS_OPTION.DOCUMENTOS_COBRAR]: 5100501
}