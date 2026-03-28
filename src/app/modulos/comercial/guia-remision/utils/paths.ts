import { ConfigPath } from '../../../../shared/models/general/utils.interface'

export interface GuiaRemisionServicePath {
  findAll: ConfigPath
  eliminar: ConfigPath
}

export interface GuiaRemisionManagerServicePath {
  anular: ConfigPath
}

export interface GuiaRemisionReportServicePath {
  printEstandarPDF: ConfigPath
  printTicketPDF: ConfigPath
  downloadGuiaRemisionExcel: ConfigPath
}

export interface GuiaRemisionServicePaths {
  guiaRemisionService: GuiaRemisionServicePath
  guiaRemisionManagerService: GuiaRemisionManagerServicePath
  guiaRemisionReportService: GuiaRemisionReportServicePath
}

export function buildGuiaRemisionPaths(services: {
  guiaRemisionService: any,
  guiaRemisionManagerService: any,
  guiaRemisionReportService: any
}, obtenerPath: any): GuiaRemisionServicePaths {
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
    guiaRemisionService: {
      findAll: build(services.guiaRemisionService, 'findAll', 'Buscar guías de remisión', 'guiaRemisionService'),
      eliminar: build(services.guiaRemisionService, 'eliminar', 'Eliminar guía de remisión', 'guiaRemisionService'),
    },
    guiaRemisionManagerService: {
      anular: build(services.guiaRemisionManagerService, 'anular', 'Anular guía de remisión', 'guiaRemisionManagerService'),
    },
    guiaRemisionReportService: {
      printEstandarPDF: build(services.guiaRemisionReportService, 'printEstandarPDF', 'Imprimir guía de remisión', 'guiaRemisionReportService'),
      printTicketPDF: build(services.guiaRemisionReportService, 'printTicketPDF', 'Imprimir ticket', 'guiaRemisionReportService'),
      downloadGuiaRemisionExcel: build(services.guiaRemisionReportService, 'downloadGuiaRemisionExcel', 'Descargar guías de remisión', 'guiaRemisionReportService'),
    }
  }
}
