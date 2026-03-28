import { ConfigPath } from '../../../../shared/models/general/utils.interface'

export interface OrdenDevolucionServicePath {
  findAll: ConfigPath
}

export interface OrdenDevolucionManagerServicePath {
  visar: ConfigPath
  anular: ConfigPath
  cerrar: ConfigPath
}

export interface OrdenDevolucionReportServicePath {
  printEstandarPDF: ConfigPath
  downloadOrdenDevolucionExcel: ConfigPath
}

export interface OrdenDevolucionServicePaths {
  ordenDevolucionService: OrdenDevolucionServicePath
  ordenDevolucionManagerService: OrdenDevolucionManagerServicePath
  ordenDevolucionReportService: OrdenDevolucionReportServicePath
}

export function buildOrdenDevolucionPaths(services: {
  ordenDevolucionService: any,
  ordenDevolucionManagerService: any,
  ordenDevolucionReportService: any
}, obtenerPath: any): OrdenDevolucionServicePaths {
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
    ordenDevolucionService: {
      findAll: build(services.ordenDevolucionService, 'findAll', 'Buscar ordenes de devolución', 'ordenDevolucionService'),
    },
    ordenDevolucionManagerService: {
      visar: build(services.ordenDevolucionManagerService, 'visar', 'Visar orden de devolución', 'ordenDevolucionManagerService'),
      anular: build(services.ordenDevolucionManagerService, 'anular', 'Anular orden de devolución', 'ordenDevolucionManagerService'),
      cerrar: build(services.ordenDevolucionManagerService, 'cerrar', 'Cerrar orden de devolución', 'ordenDevolucionManagerService'),
    },
    ordenDevolucionReportService: {
      printEstandarPDF: build(services.ordenDevolucionReportService, 'printEstandarPDF', 'Imprimir orden de devolución', 'ordenDevolucionReportService'),
      downloadOrdenDevolucionExcel: build(services.ordenDevolucionReportService, 'downloadOrdenDevolucionExcel', 'Descargar ordenes de devolución', 'ordenDevolucionReportService'),
    }
  }
}
