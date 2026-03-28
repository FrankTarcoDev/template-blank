import { ConfigPath } from '../../../../../shared/models/general/utils.interface'

export interface ComprobantePercepcionServicePath {
  findAll: ConfigPath
}

export interface ComprobantePercepcionManagerServicePath {
  enviarCtaCte: ConfigPath
  anular: ConfigPath
}

export interface ComprobantePercepcionReportServicePath {
  printEstandarPDF: ConfigPath
  downloadEstandarPDF: ConfigPath
}

export interface ComprobantePercepcionServicePaths {
  comprobantePercepcionService: ComprobantePercepcionServicePath
  comprobantePercepcionManagerService: ComprobantePercepcionManagerServicePath
  comprobantePercepcionReportService: ComprobantePercepcionReportServicePath
}

export function buildComprobantePercepcionPaths(services: {
  comprobantePercepcionService: any,
  comprobantePercepcionManagerService: any,
  comprobantePercepcionReportService: any
}, obtenerPath: any): ComprobantePercepcionServicePaths {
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
    comprobantePercepcionService: {
      findAll: build(services.comprobantePercepcionService, 'findAll', 'Buscar comprobantes de percepción', 'comprobantePercepcionService'),
    },
    comprobantePercepcionManagerService: {
      enviarCtaCte: build(services.comprobantePercepcionManagerService, 'enviarCtaCte', 'Enviar a Cta Cte', 'comprobantePercepcionManagerService'),
      anular: build(services.comprobantePercepcionManagerService, 'anular', 'Anular comprobante de percepción', 'comprobantePercepcionManagerService'),
    },
    comprobantePercepcionReportService: {
      printEstandarPDF: build(services.comprobantePercepcionReportService, 'printEstandarPDF', 'Imprimir comprobante de percepción', 'comprobantePercepcionReportService'),
      downloadEstandarPDF: build(services.comprobantePercepcionReportService, 'downloadEstandarPDF', 'Descargar comprobante de percepción', 'comprobantePercepcionReportService'),
    }
  }
}
