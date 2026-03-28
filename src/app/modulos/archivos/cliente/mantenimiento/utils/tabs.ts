export const permisosMantenimientoClientes = {
  general: 303001,
  clases: 303002,
  creditos: 303003,
  condipag: 303004,
  contactos: 303005,
  direcciones: 303006,
  bancos: 303007,
  adjuntos: 303008
} as const

export const tabsConsultaClientes = [
  { key: 'general', title: 'Datos generales', active: 1 },
  { key: 'clases', title: 'Clases', active: 2 },
  { key: 'creditos', title: 'Créditos', active: 3 },
  { key: 'condipag', title: 'Condiciones de pago', active: 4 },
  { key: 'contactos', title: 'Contactos', active: 5 },
  { key: 'direcciones', title: 'Sede / Dirección de envío', active: 7 },
  { key: 'bancos', title: 'Bancos', active: 8 },
  { key: 'cotizaciones', title: 'Cotizaciones', active: 9 },
  { key: 'ventas', title: 'Ventas', active: 10 },
  { key: 'pedidos', title: 'Pedidos', active: 11 },
  { key: 'factura', title: 'Facturas', active: 12 },
  { key: 'boleta', title: 'Boletas', active: 13 },
  { key: 'guia', title: 'Guías de remisión', active: 14 }
];

export const tabsMantenimientoClientes = [
  { key: 'general', title: 'Datos generales', active: 1 }
]

export const tabsMantenimientoClientesPush = [
  { key: 'general', title: 'Datos generales', active: 1, acceso: permisosMantenimientoClientes.general },
  { key: 'clases', title: 'Clases', active: 2, acceso: permisosMantenimientoClientes.clases },
  { key: 'creditos', title: 'Créditos', active: 3, acceso: permisosMantenimientoClientes.creditos },
  { key: 'condipag', title: 'Condiciones de pago', active: 4, acceso: permisosMantenimientoClientes.condipag },
  { key: 'contactos', title: 'Contactos', active: 5, acceso: permisosMantenimientoClientes.contactos },
  { key: 'direcciones', title: 'Sede / Dirección de envío', active: 7, acceso: permisosMantenimientoClientes.direcciones },
  { key: 'bancos', title: 'Bancos', active: 8, acceso: permisosMantenimientoClientes.bancos },
  { key: 'adjuntos', title: 'Adjuntos', active: 15, acceso: permisosMantenimientoClientes.adjuntos }
]
