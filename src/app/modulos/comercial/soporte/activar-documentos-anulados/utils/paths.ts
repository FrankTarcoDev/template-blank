import { ConfigPath } from '../../../../../shared/models/general/utils.interface'

export interface ActivarDocumentosAnuladosServicePath {
  findByNumInt: ConfigPath
  activeGuiaRemision: ConfigPath
  activeComprobante: ConfigPath
}

export interface ActivarDocumentosAnuladosServicePaths {
  activarDocumentosAnuladosService: ActivarDocumentosAnuladosServicePath
}

export function buildActivarDocumentosAnuladosPaths(services: {
  activarDocumentosAnuladosService: any
}, obtenerPath: any): ActivarDocumentosAnuladosServicePaths {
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
    activarDocumentosAnuladosService: {
      findByNumInt: build(services.activarDocumentosAnuladosService, 'findByNumInt', 'Buscar documento anulado por número interno', 'activarDocumentosAnuladosService'),
      activeGuiaRemision: build(services.activarDocumentosAnuladosService, 'activeGuiaRemision', 'Activar guía de remisión', 'activarDocumentosAnuladosService'),
      activeComprobante: build(services.activarDocumentosAnuladosService, 'activeComprobante', 'Activar comprobante', 'activarDocumentosAnuladosService'),
    }
  }
}
