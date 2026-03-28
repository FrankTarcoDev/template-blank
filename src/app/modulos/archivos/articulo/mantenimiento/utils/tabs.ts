export const permisosMantenimientoArticulos = {
  general: 103001,
  clases: 103002,
  especificaciones: 103003,
  imagenes: 103004,
  clasesalternativas: 103005,
  listaprecios: 103006,
  detraccion: 103007,
  glosa: 103008,
  adjuntos: 103009,
  ean: 103010
} as const

export const tabsConsultaArticulos = [
  { key: 'clases', title: 'Clases', active: 1 },
  { key: 'especificaciones', title: 'Especificaciones', active: 2 },
  { key: 'imagenes', title: 'Imágenes', active: 3 },
  { key: 'clasesglobales', title: 'Clases globales', active: 4 },
  { key: 'listaprecios', title: 'Lista de precios', active: 5 },
  { key: 'detraccion', title: 'Detracción', active: 6 },
  { key: 'stock', title: 'Stock', active: 7 },
  { key: 'cotizaciones', title: 'Cotizaciones', active: 8 },
  { key: 'ventas', title: 'Ventas', active: 9 },
  { key: 'compras', title: 'Compras', active: 10 },
  { key: 'preciosproveedor', title: 'Precio de proveedor', active: 11 },
  { key: 'comprometido', title: 'Comprometido', active: 12 },
  { key: 'disponible', title: 'Disponible', active: 13 },
  { key: 'porrecibir', title: 'Por recibir', active: 14 },
  { key: 'adjuntos', title: 'Adjuntos', active: 15 }
]

export const tabsMantenimientoArticulos = [
  { key: 'general', title: 'Datos generales', active: 1 }
]

export const tabsMantenimientoArticulosPush = [
  { key: 'general', title: 'Datos generales', active: 1, acceso: permisosMantenimientoArticulos.general },
  { key: 'clases', title: 'Clases', active: 2, acceso: permisosMantenimientoArticulos.clases },
  { key: 'especificaciones', title: 'Especificaciones', active: 3, acceso: permisosMantenimientoArticulos.especificaciones },
  { key: 'imagenes', title: 'Imágenes', active: 4, acceso: permisosMantenimientoArticulos.imagenes },
  { key: 'clasesalternativas', title: 'Clases alternativas', active: 5, acceso: permisosMantenimientoArticulos.clasesalternativas },
  { key: 'listaprecios', title: 'Lista de precios', active: 6, acceso: permisosMantenimientoArticulos.listaprecios },
  { key: 'detraccion', title: 'Detracción', active: 7, acceso: permisosMantenimientoArticulos.detraccion },
  { key: 'glosa', title: 'Glosa', active: 8, acceso: permisosMantenimientoArticulos.glosa },
  { key: 'adjuntos', title: 'Adjuntos', active: 9, acceso: permisosMantenimientoArticulos.adjuntos },
  { key: 'ean', title: 'EAN', active: 10, acceso: permisosMantenimientoArticulos.ean }
];
