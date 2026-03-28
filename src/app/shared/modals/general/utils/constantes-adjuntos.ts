// export const CATEGORIA_ADJUNTOS = {
//     "OTROS": 0,
//     "CONSTANCIA_PAGOS_COBRANZA": 1,
//     "DOCUMENTACION_TECNICA": 2,
//     "RESOLUCION_JUDICIAL_DOCUMENTO_LEGAL": 3,
//     "CORREO_COMUNICACION": 4
// }

// const LABELS: Record<keyof typeof CATEGORIA_ADJUNTOS, string> = {
//   OTROS: 'Otros',
//   CONSTANCIA_PAGOS_COBRANZA: 'Constancia de Pagos / Cobranza',
//   DOCUMENTACION_TECNICA: 'Documentación Técnica',
//   RESOLUCION_JUDICIAL_DOCUMENTO_LEGAL: 'Resolución Judicial / Documento Legal',
//   CORREO_COMUNICACION: 'Correo / Comunicación'
// }

// export const CATEGORIAS_LIST = [
//   ...Object.entries(CATEGORIA_ADJUNTOS).map(([key, codigo]) => ({
//     codigo,
//     descri: LABELS[key as keyof typeof CATEGORIA_ADJUNTOS]
//   }))
// ]