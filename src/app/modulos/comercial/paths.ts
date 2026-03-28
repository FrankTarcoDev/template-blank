import { buildCotizacionPaths } from './cotizacion/utils/paths';
import { buildOrdenPedidoPaths } from './orden-pedido/utils/paths';
import { buildOrdenDevolucionPaths } from './orden-devolucion/utils/paths';
import { buildGuiaRemisionPaths } from './guia-remision/utils/paths';
import { buildComprobantePercepcionPaths } from './percepcion/comprobante-percepcion/utils/paths';
import { buildVentasFacturaGuiaPaths } from './ventas-factura-guia/utils/paths';
import { buildActivarDocumentosAnuladosPaths } from './soporte/activar-documentos-anulados/utils/paths';
import { buildComisionesMensualesVendedorPaths } from './comisiones/mantenimiento/utils/paths';
import { buildCpeAnticiposClientePaths } from './consultas/cpe-anticipos-cliente/utils/paths';
import { buildComunicacionBajaResumenDiarioPaths } from './consultas/comunicacion-baja-resumen-diario/utils/paths';
import { buildComprobantesPaths, buildSunatPaths } from './shared/utils/paths';
import { obtenerPath } from 'shared-tsi';

export const pathsComercial = {
    cotizacion: (services: any) => buildCotizacionPaths(services, obtenerPath),
    ordenPedido: (services: any) => buildOrdenPedidoPaths(services, obtenerPath),
    ordenDevolucion: (services: any) => buildOrdenDevolucionPaths(services, obtenerPath),
    guiaRemision: (services: any) => buildGuiaRemisionPaths(services, obtenerPath),
    comprobantePercepcion: (services: any) => buildComprobantePercepcionPaths(services, obtenerPath),
    ventasFacturaGuia: (services: any) => buildVentasFacturaGuiaPaths(services, obtenerPath),
    comunicacionBajaResumenDiario: (services: any) => buildComunicacionBajaResumenDiarioPaths(services, obtenerPath),
    cpeAnticiposCliente: (services: any) => buildCpeAnticiposClientePaths(services, obtenerPath),
    comisionesMensualesVendedor: (services: any) => buildComisionesMensualesVendedorPaths(services, obtenerPath),
    activarDocumentosAnulados: (services: any) => buildActivarDocumentosAnuladosPaths(services, obtenerPath),
    sunat: (services: any) => buildSunatPaths(services, obtenerPath),
    comprobantes: (services: any) => buildComprobantesPaths(services, obtenerPath),
}
