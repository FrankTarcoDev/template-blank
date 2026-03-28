import { ConfigPath } from '../../../../shared/models/general/utils.interface'

export interface VentasFacturaGuiaServicePath {
  findAll: ConfigPath
  eliminar: ConfigPath
}

export interface VentasFacturaGuiaManagerServicePath {
  anular: ConfigPath
}

export interface VentasFacturaGuiaReportServicePath {
  downloadVentasFacturaGuiaExcel: ConfigPath
}

export interface VentasFacturaGuiaServicePaths {
  ventasFacturaGuiaService: VentasFacturaGuiaServicePath
  ventasFacturaGuiaManagerService: VentasFacturaGuiaManagerServicePath
  ventasFacturaGuiaReportService: VentasFacturaGuiaReportServicePath
}

export function buildVentasFacturaGuiaPaths(services: {
  ventasFacturaGuiaService: any,
  ventasFacturaGuiaManagerService: any,
  ventasFacturaGuiaReportService: any
}, obtenerPath: any): VentasFacturaGuiaServicePaths {
  const build = (service: any, method: string, title: string, serviceName: string): ConfigPath => {
    const info = obtenerPath(service, method)
    return {
      TITLE: title,
      METHOD: info.method,
      PATH: info.path,
      SERVICE: serviceName,
    }
  }

  return {
    ventasFacturaGuiaService: {
      findAll: build(services.ventasFacturaGuiaService, 'findAll', 'Buscar comprobantes de venta', 'ventasFacturaGuiaService'),
      eliminar: build(services.ventasFacturaGuiaService, 'eliminar', 'Eliminar comprobante de venta', 'ventasFacturaGuiaService'),
    },
    ventasFacturaGuiaManagerService: {
      anular: build(services.ventasFacturaGuiaManagerService, 'anular', 'Anular comprobante de venta', 'ventasFacturaGuiaManagerService'),
    },
    ventasFacturaGuiaReportService: {
      downloadVentasFacturaGuiaExcel: build(services.ventasFacturaGuiaReportService, 'downloadVentasFacturaGuiaExcel', 'Descargar comprobantes de venta', 'ventasFacturaGuiaReportService'),
    }
  }
}
