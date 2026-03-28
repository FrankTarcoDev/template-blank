export const permisosMantenimientoProveedor = {
  general: 203001,
  clases: 203002,
  contactos: 203003,
  direcciones: 203004,
  bancos: 203005,
  claseart: 203007,
  defcomp: 203008,
  adjuntos: 203006
} as const

export const tabsConsultaProveedor = [
  { key: 'general', title: 'Datos generales', active: 1 },
  { key: 'clases', title: 'Clases', active: 2 },
  { key: 'contactos', title: 'Contactos', active: 5 },
  { key: 'direcciones', title: 'Sede / Dirección de envío', active: 7 },
  { key: 'bancos', title: 'Bancos', active: 8 },
  { key: 'compras', title: 'Compras', active: 16 },
];

export const tabsMantenimientoProveedor = [
  { key: 'general', title: 'Datos generales', active: 1 }
]

export const tabsMantenimientoProveedorPush = [
  { key: 'general', title: 'Datos generales', active: 1, acceso: permisosMantenimientoProveedor.general },
  { key: 'clases', title: 'Clases', active: 2, acceso: permisosMantenimientoProveedor.clases },
  { key: 'contactos', title: 'Contactos', active: 5, acceso: permisosMantenimientoProveedor.contactos },
  { key: 'direcciones', title: 'Sede / Dirección de envío', active: 7, acceso: permisosMantenimientoProveedor.direcciones },
  { key: 'bancos', title: 'Bancos', active: 8, acceso: permisosMantenimientoProveedor.bancos },
  { key: 'claseart', title: 'Clase de artículo', active: 9, acceso: permisosMantenimientoProveedor.claseart },
  { key: 'defcomp', title: 'Defecto en registro de compras', active: 10, acceso: permisosMantenimientoProveedor.defcomp },
  { key: 'adjuntos', title: 'Adjuntos', active: 15, acceso: permisosMantenimientoProveedor.adjuntos }
]
