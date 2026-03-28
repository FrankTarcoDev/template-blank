import { ConfigPath } from '../../../../../shared/models/general/utils.interface'

export interface CpeAnticiposClienteServicePath {
  findAnticiposClientes: ConfigPath
}

export interface CpeAnticiposClienteServicePaths {
  cpeAnticiposClienteService: CpeAnticiposClienteServicePath
}

export function buildCpeAnticiposClientePaths(services: {
  cpeAnticiposClienteService: any
}, obtenerPath: any): CpeAnticiposClienteServicePaths {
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
    cpeAnticiposClienteService: {
      findAnticiposClientes: build(services.cpeAnticiposClienteService, 'findAnticiposClientes', 'Buscar anticipos de clientes', 'cpeAnticiposClienteService'),
    }
  }
}
