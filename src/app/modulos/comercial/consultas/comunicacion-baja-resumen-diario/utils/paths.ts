import { ConfigPath } from '../../../../../shared/models/general/utils.interface'

export interface ComunicacionBajaResumenDiarioServicePath {
  findComunicacionBaja: ConfigPath
  findResumenDiario: ConfigPath
  findResumenDiarioDetalle: ConfigPath
  findComunicacionBajaDetalle: ConfigPath
}

export interface ComunicacionBajaResumenDiarioReportServicePath {
  printDetalleResumenDiarioPDF: ConfigPath
}

export interface ComunicacionBajaResumenDiarioServicePaths {
  comunicacionBajaResumenDiarioService: ComunicacionBajaResumenDiarioServicePath
  comunicacionBajaResumenDiarioReportService: ComunicacionBajaResumenDiarioReportServicePath
}

export function buildComunicacionBajaResumenDiarioPaths(services: {
  comunicacionBajaResumenDiarioService: any,
  comunicacionBajaResumenDiarioReportService: any
}, obtenerPath: any): ComunicacionBajaResumenDiarioServicePaths {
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
    comunicacionBajaResumenDiarioService: {
      findComunicacionBaja: build(services.comunicacionBajaResumenDiarioService, 'findComunicacionBaja', 'Buscar comunicación de baja', 'comunicacionBajaResumenDiarioService'),
      findResumenDiario: build(services.comunicacionBajaResumenDiarioService, 'findResumenDiario', 'Buscar resumen diario', 'comunicacionBajaResumenDiarioService'),
      findResumenDiarioDetalle: build(services.comunicacionBajaResumenDiarioService, 'findResumenDiarioDetalle', 'Detalle resumen diario', 'comunicacionBajaResumenDiarioService'),
      findComunicacionBajaDetalle: build(services.comunicacionBajaResumenDiarioService, 'findComunicacionBajaDetalle', 'Detalle comunicación de baja', 'comunicacionBajaResumenDiarioService'),
    },
    comunicacionBajaResumenDiarioReportService: {
      printDetalleResumenDiarioPDF: build(services.comunicacionBajaResumenDiarioReportService, 'printDetalleResumenDiarioPDF', 'Imprimir detalle resumen diario', 'comunicacionBajaResumenDiarioReportService'),
    }
  }
}
