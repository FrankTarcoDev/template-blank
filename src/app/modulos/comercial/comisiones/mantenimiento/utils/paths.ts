import { ConfigPath } from '../../../../../shared/models/general/utils.interface'

export interface ComisionesMensualesVendedorServicePath {
  findAll: ConfigPath
  findPeriodoComision: ConfigPath
}

export interface ComisionesMensualesVendedorManagerServicePath {
  verifyDocumentos: ConfigPath
  unverifyDocumentos: ConfigPath
  updateVendedor: ConfigPath
}

export interface ComisionesMensualesVendedorServicePaths {
  comisionesMensualesVendedorService: ComisionesMensualesVendedorServicePath
  comisionesMensualesVendedorManagerService: ComisionesMensualesVendedorManagerServicePath
}

export function buildComisionesMensualesVendedorPaths(services: {
  comisionesMensualesVendedorService: any,
  comisionesMensualesVendedorManagerService: any
}, obtenerPath: any): ComisionesMensualesVendedorServicePaths {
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
    comisionesMensualesVendedorService: {
      findAll: build(services.comisionesMensualesVendedorService, 'findAll', 'Buscar comisiones mensuales vendedor', 'comisionesMensualesVendedorService'),
      findPeriodoComision: build(services.comisionesMensualesVendedorService, 'findPeriodoComision', 'Buscar periodo comisión', 'comisionesMensualesVendedorService'),
    },
    comisionesMensualesVendedorManagerService: {
      verifyDocumentos: build(services.comisionesMensualesVendedorManagerService, 'verifyDocumentos', 'Verificar documentos', 'comisionesMensualesVendedorManagerService'),
      unverifyDocumentos: build(services.comisionesMensualesVendedorManagerService, 'unverifyDocumentos', 'Desverificar documentos', 'comisionesMensualesVendedorManagerService'),
      updateVendedor: build(services.comisionesMensualesVendedorManagerService, 'updateVendedor', 'Actualizar vendedor', 'comisionesMensualesVendedorManagerService'),
    }
  }
}
