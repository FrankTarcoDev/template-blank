import { ConfigPath } from '../../../../shared/models/general/utils.interface'

export interface OrdenPedidoServicePath {
  findAll: ConfigPath
  findByNumint: ConfigPath
  save: ConfigPath
  update: ConfigPath
}

export interface OrdenPedidoManagerServicePath {
  calcular: ConfigPath
  visar: ConfigPath
  anular: ConfigPath
  cerrar: ConfigPath
}

export interface OrdenPedidoReportServicePath {
  printEstandarPDF: ConfigPath
  printSaldosPDF: ConfigPath
  printMaterialesPDF: ConfigPath
  printMargenUtilidadPDF: ConfigPath
  downloadOrdenPedidoExcel: ConfigPath
  importOrdenPedidoCENEstandar: ConfigPath
  downloadFormatoBlancoEstandarExcel: ConfigPath
  importOrdenPedidoCENExtendido: ConfigPath
  downloadFormatoBlancoExtendidoExcel: ConfigPath
}


export interface OrdenPedidoServicePaths {
  ordenPedidoService: OrdenPedidoServicePath
  ordenPedidoManagerService: OrdenPedidoManagerServicePath
  ordenPedidoReportService: OrdenPedidoReportServicePath
}


export function buildOrdenPedidoPaths(services: {
  ordenPedidoService: any,
  ordenPedidoManagerService: any,
  ordenPedidoReportService: any
}, obtenerPath: any): OrdenPedidoServicePaths {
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
    ordenPedidoService: {
      findAll: build(services.ordenPedidoService, 'findAll', 'Buscar ordenes de pedido', 'ordenPedidoService'),
      findByNumint: build(services.ordenPedidoService, 'findByNumint', 'Obtener orden de pedido por número interno', 'ordenPedidoService'),
      save: build(services.ordenPedidoService, 'save', 'Registrar orden de pedido', 'ordenPedidoService'),
      update: build(services.ordenPedidoService, 'update', 'Actualizar orden de pedido', 'ordenPedidoService'),
    },
    ordenPedidoManagerService: {
      calcular: build(services.ordenPedidoManagerService, 'calcular', 'Calcular orden de pedido', 'ordenPedidoManagerService'),
      visar: build(services.ordenPedidoManagerService, 'visar', 'Visar orden de pedido', 'ordenPedidoManagerService'),
      anular: build(services.ordenPedidoManagerService, 'anular', 'Anular orden de pedido', 'ordenPedidoManagerService'),
      cerrar: build(services.ordenPedidoManagerService, 'cerrar', 'Cerrar orden de pedido', 'ordenPedidoManagerService'),
    },
    ordenPedidoReportService: {
      printEstandarPDF: build(services.ordenPedidoReportService, 'printEstandarPDF', 'Imprimir orden de pedido', 'ordenPedidoReportService'),
      printSaldosPDF: build(services.ordenPedidoReportService, 'printSaldosPDF', 'Imprimir saldos', 'ordenPedidoReportService'),
      printMaterialesPDF: build(services.ordenPedidoReportService, 'printMaterialesPDF', 'Imprimir materiales', 'ordenPedidoReportService'),
      printMargenUtilidadPDF: build(services.ordenPedidoReportService, 'printMargenUtilidadPDF', 'Imprimir margen de utilidad', 'ordenPedidoReportService'),
      downloadOrdenPedidoExcel: build(services.ordenPedidoReportService, 'downloadOrdenPedidoExcel', 'Descargar ordenes de pedido', 'ordenPedidoReportService'),
      importOrdenPedidoCENEstandar: build(services.ordenPedidoReportService, 'importOrdenPedidoCENEstandar', 'Importar orden pedido CEN estándar', 'ordenPedidoReportService'),
      downloadFormatoBlancoEstandarExcel: build(services.ordenPedidoReportService, 'downloadFormatoBlancoEstandarExcel', 'Descargar formato blanco estándar', 'ordenPedidoReportService'),
      importOrdenPedidoCENExtendido: build(services.ordenPedidoReportService, 'importOrdenPedidoCENExtendido', 'Importar orden pedido CEN extendido', 'ordenPedidoReportService'),
      downloadFormatoBlancoExtendidoExcel: build(services.ordenPedidoReportService, 'downloadFormatoBlancoExtendidoExcel', 'Descargar formato blanco extendido', 'ordenPedidoReportService'),
    }
  }
}
