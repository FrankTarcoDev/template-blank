import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Cobradores, Direcciones, Transportista, Vehiculo } from '../models/general/recursos.model';
import { lastValueFrom, Observable } from 'rxjs';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { configModal, ToastService } from 'ng-components-tsi';
import { ProveedorService } from '../../modulos/archivos/proveedor/data-access/proveedor.service';
import { PlanCuentasService } from '@plan-cuentas/data-access/plan-cuentas.service';
import { PlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { ConsultasModalesComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/consultas-modales-comercial-logistica.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { TProyectos } from '@contabilidad/configuracion/proyectos/models/TProyectos.model';
import { CentroCostoService } from '@contabilidad/configuracion/centro-costo/data-access/centro-costo.service';
import { TProyectosService } from '@contabilidad/configuracion/proyectos/data-access/tproyectos.service';
import { CentroCostoResponse } from '@contabilidad/configuracion/centro-costo/models/centro-costo-response.model';
import { SubcentroCosto } from '@archivos/subcentro-costo/models/subcentro-costo.model';
import { SubcentroCostoService } from '@archivos/subcentro-costo/data-access/subcentro-costo.service';
import { CuentaAlternativa } from '@archivos/plan-cuentas/models/plan-cuentas-detalle';
import { SesionService } from 'core-tsi';
import { validaArray } from 'shared-tsi';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { ClasesDetalleDocumentoService } from '@shared/modals/comercial-logistica/features/md-clases-detalle/data-access/clases-detalle-documento.service';
import { FlujoCaja } from '@configuracion/flujo-caja/models/flujo-caja.model';
import { FlujoCajaService } from '@configuracion/flujo-caja/data-access/flujo-caja.service';
import { UnidadNegocioService } from '@configuracion/unidad-negocio/data-access/unidad-negocio.service';
import { UnidadNegocio } from '@configuracion/unidad-negocio/models/unidad-negocio.model';
import { CondicionPagoService } from '@configuracion/condicion-pago/data-access/condicion-pago.service';
import { EntidadesService } from '@configuracion/entidades/data-access/entidades.service';
import { DocumentoCobranzaService } from '@configuracion/documento-cobranza/data-access/documento-cobranza.service';
import { RecursosService } from './recursos.service';
import { TipoInterlocutorService } from '@configuracion/tipo-interlocutor/data-access/tipo-interlocutor.service';
import { DOCS_VALIDA_ETIQUETAS_REPETIDAS } from '@comercial/shared/ui/cabecera-documento-comercial/utils/configuracion-comercial';
import { ClasesClienteService } from '@archivos/cliente/clases/data-access/clases-cliente.service';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';
import { SITUACIONES_PROYECTO } from '@contabilidad/configuracion/proyectos/utils/constantes';
import { ClasesArticuloManagerService } from '@archivos/articulo/clases/data-access/clases-articulo-manager.service';
import { ActualizaNumerosUnicosService } from '@cuentas-cobrar/soporte/actualiza-numeros-unicos/data-access/actualiza-numeros-unicos.service';

@Injectable({
  providedIn: 'root'
})
export class ListModalService {
  private readonly sesion = inject(SesionService)
  private toast = inject(ToastService)
  private modalService = inject(NgbModal)
  private articuloService = inject(ArticuloService)
  private clasesArticuloManagerService = inject(ClasesArticuloManagerService)
  private planCuentaService = inject(PlanCuentasService)
  private tproyectoService = inject(TProyectosService)
  private centroCostoService = inject(CentroCostoService)
  private subCentroCostoService = inject(SubcentroCostoService)
  private clienteService = inject(ClienteService)
  private proveedorService = inject(ProveedorService)
  private flujoCajaService = inject(FlujoCajaService)
  private unidadNegocioService = inject(UnidadNegocioService)
  private condicionPagoService = inject(CondicionPagoService)
  private entidadesService = inject(EntidadesService)
  private documentoCobranzaService = inject(DocumentoCobranzaService)
  private recursosService = inject(RecursosService)
  private tipoInterlocutorService = inject(TipoInterlocutorService)
  private clasesClienteService = inject(ClasesClienteService)
  private actualizaNumerosUnicosService = inject(ActualizaNumerosUnicosService)

  private consultasModalesComercialLogisticaService = inject(ConsultasModalesComercialLogisticaService)
  private clasesDetalleDocumentoService = inject(ClasesDetalleDocumentoService)

  async openModalCliente(filtro: string, isCodigo?: boolean, withAdicionalData?: boolean, soloActivos?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = (isCodigo ? this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, filtro, soloActivos) : this.clienteService.findCliente(ARCHIVOS_TYPE.CLIENTE, null, filtro, true)) as Observable<any>

    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {

          if (isCodigo) {
            resolve({ codigo: res.codcli, descri: res.razonc, data: res })
            return
          }

          if (res.length == 1 && !withAdicionalData) {
            const extraer = res[0]
            resolve({ codigo: extraer.codcli, descri: extraer.razonc })
            return
          }

          if (res.length == 1 && withAdicionalData) {
            const extraer = res[0]
            this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, extraer.codcli, soloActivos).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el cliente por código.')
                reject()
              }
            })
            return
          }

          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('clientes')

          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()

            if (!withAdicionalData) {
              resolve({ codigo: data.codcli, descri: data.razonc })
              return
            }

            this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, data.codcli, soloActivos).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el cliente por código.')
                reject()
              }
            })
          })

          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro cliente.')
          reject()
        },
      })
    })
  }

  async openModalInterlocutor(filtro: string, isCodigo?: boolean, withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const peticion = (isCodigo ? this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.INTERLOCUTOR, filtro, true) : this.clienteService.findCliente(ARCHIVOS_TYPE.INTERLOCUTOR, null, filtro, true)) as Observable<any>

    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {

          if (isCodigo) {
            resolve({ codigo: res.codcli, descri: res.razonc, data: res })
            return
          }

          if (res.length == 1 && !withAdicionalData) {
            const extraer = res[0]
            resolve({ codigo: extraer.codcli, descri: extraer.razonc })
            return
          }

          if (res.length == 1 && withAdicionalData) {
            const extraer = res[0]
            this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.INTERLOCUTOR, extraer.codcli, true).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el interlocutor por código.')
                reject()
              }
            })
            return
          }

          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('interlocutores')

          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()

            if (!withAdicionalData) {
              resolve({ codigo: data.codcli, descri: data.razonc })
              return
            }

            this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.INTERLOCUTOR, data.codcli, true).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el interlocutor por código.')
                reject()
              }
            })
          })

          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro interlocutor.')
          reject()
        },
      })
    })
  }

  async openModalProveedor(filtro: string, isCodigo?: boolean, withAdicionalData?: boolean, soloActivos?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const peticion = isCodigo ? this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.PROVEEDOR, filtro, soloActivos) : this.clienteService.findCliente(ARCHIVOS_TYPE.PROVEEDOR, null, filtro, soloActivos) as Observable<any>

    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          if (isCodigo) {
            resolve({ codigo: res.codcli, descri: res.razonc, data: res })
            return
          }

          if (res.length == 1 && !withAdicionalData) {
            const extraer = res[0]
            resolve({ codigo: extraer.codpro, descri: extraer.razonc })
            return
          }

          if (res.length == 1 && withAdicionalData) {
            const extraer = res[0]
            this.proveedorService.findProveedorByCodigo(extraer.codpro, soloActivos).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el proveedor por código.')
                reject()
              }
            })
            return
          }

          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('proveedores')

          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()

            if (!withAdicionalData) {
              resolve({ codigo: data.codpro, descri: data.razonc })
              return
            }

            this.proveedorService.findProveedorByCodigo(data.codpro, soloActivos).subscribe({
              next: (res) => {
                resolve({ codigo: res.codcli, descri: res.razonc, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el proveedor por código.')
                reject()
              }
            })
          })

          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro proveedor.')
          reject()
        }
      })
    })
  }

  async openModalArticulo(filtro: string, tipinv: number, codalm: number, codmon: string, femisi: string, tipcam: number, incigv: boolean, codtit: number, codpro: string, isCodigo?: boolean, withAdicionalData?: boolean, soloActivos?: boolean, simpleSearch?: boolean, isMaterial?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const peticion = isCodigo
      ? (
        withAdicionalData
          ? (
            isMaterial
              ? this.articuloService.findArticuloByCodigo(tipinv, filtro)
              : this.articuloService.findArticuloByCodigoForItem(tipinv, filtro, codalm, codmon, femisi, tipcam, incigv, codtit, codpro)
          )
          : this.articuloService.findArticuloByCodigo(tipinv, filtro)
      )
      : this.articuloService.findArticulo(tipinv, null, filtro, soloActivos)
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {

          if (isCodigo) {
            resolve({ codigo: res.codart, descri: res.descri, data: res })
            return
          }

          if (res.length == 1 && !withAdicionalData && !simpleSearch) {
            const extraer = res[0]
            resolve({ codigo: extraer.codart, descri: extraer.descri })
            return
          } else if (res.length == 1 && !withAdicionalData && simpleSearch) {
            const extraer = res[0]
            this.articuloService.findArticuloByCodigo(extraer.tipinv, extraer.codart).subscribe({
              next: (res) => {
                resolve({ codigo: res.codart, descri: res.descri, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.')
                reject()
              }
            })
            return
          }

          if (res.length == 1 && withAdicionalData) {
            const extraer = res[0]
            this.articuloService.findArticuloByCodigoForItem(extraer.tipinv, extraer.codart, codalm, codmon, femisi, tipcam, incigv, codtit, codpro).subscribe({
              next: (res) => {
                resolve({ codigo: res.codart, descri: res.descri, data: res })
              },
              error: () => {
                this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.')
                reject()
              }
            })
            return
          }

          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('artículos')

          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            if (!withAdicionalData && !simpleSearch) {
              resolve({ codigo: data.codart, descri: data.descri })
              return
            } else if (!withAdicionalData && simpleSearch) {
              this.articuloService.findArticuloByCodigo(data.tipinv, data.codart).subscribe({
                next: (res) => {
                  resolve({ codigo: res.codart, descri: res.descri, data: res })
                },
                error: () => {
                  this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.')
                  reject()
                }
              })
              return
            }
            if (!isMaterial) {
              this.articuloService.findArticuloByCodigoForItem(data.tipinv, data.codart, codalm, codmon, femisi, tipcam, incigv, codtit, codpro).subscribe({
                next: (res) => {
                  resolve({ codigo: res.codart, descri: res.descri, data: res })
                },
                error: () => {
                  this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.')
                  reject()
                }
              })
              return
            } else {
              this.articuloService.findArticuloByCodigo(data.tipinv, data.codart).subscribe({
                next: (res) => {
                  resolve({ codigo: res.codart, descri: res.descri, data: res })
                },
                error: () => {
                  this.toast.warning('Advertencia', 'No se pudo encontrar resultado al buscar el artículo por código.')
                  reject()
                }
              })
            }
          })
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro artículo.')
          reject()
        },
      })
    })
  }

  async openModalEtiqueta(filtro: string, tipinv?: number, codart?: string, codtit?: number, codalm?: number, withAdicionalData?: boolean, detalle?: DetalleDocumentosCab[], keyDocumento?: string): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const peticion = (filtro ? this.consultasModalesComercialLogisticaService.getEtiquetasByCodigo(filtro, codtit, codalm) : this.consultasModalesComercialLogisticaService.getEtiquetasByArticulo(tipinv, codart, codalm)) as Observable<any>

    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {

          if (filtro) {
            resolve({ codigo: filtro, descri: filtro, data: res })
            return
          }

          if (res.length == 1 && !withAdicionalData && !detalle) {
            const extraer = res[0]
            resolve({ codigo: extraer.ETIQUETA, descri: extraer.ETIQUETA })
            return
          }

          if (res.length == 1 && withAdicionalData && !detalle) {
            const extraer = res[0]
            resolve({ codigo: extraer.ETIQUETA, descri: extraer.ETIQUETA, data: extraer })
            return
          }

          const esArrayDetalle = validaArray(detalle);

          if (esArrayDetalle) {
            const etiquetasExcluir = new Set<string>();
            const etiquetasRepetidas = new Set<string>();

            for (const item of detalle) {
              if (item.consto == 7 || item.consto == 8) {
                etiquetasExcluir.add(item.etiqueta);
              } else {
                etiquetasRepetidas.add(item.etiqueta);
              }
            }
            const validaEtiquetasRepetidas = DOCS_VALIDA_ETIQUETAS_REPETIDAS.includes(keyDocumento ?? '');
            if (validaEtiquetasRepetidas) {
              res = res
                .filter(etiqueta => !etiquetasExcluir.has(etiqueta.ETIQUETA))
                .map(etiqueta =>
                  etiquetasRepetidas.has(etiqueta.ETIQUETA)
                    ? { ...etiqueta, situac: 'J' }
                    : etiqueta
                );
            } else {
              res = res.filter(etiqueta => !etiquetasRepetidas.has(etiqueta.ETIQUETA) && !etiquetasExcluir.has(etiqueta.ETIQUETA));
            }
          }

          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('etiquetas')

          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()

            if (!withAdicionalData) {
              resolve({ codigo: data.ETIQUETA, descri: data.ETIQUETA })
              return
            }

            resolve({ codigo: data.ETIQUETA, descri: data.ETIQUETA, data })
          })
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra etiqueta.')
          reject()
        },
      })
    })
  }

  async openModalVehiculo(filtro: string, isCodigo?: boolean, data?: Vehiculo[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const _data = validaArray(data) ? data : this.sesion.getVehiculos();

    const filtrando = isCodigo ? _data.filter(e => (e.codveh ?? '').toString().startsWith(filtro)) : _data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro vehiculo.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codveh, descri: extraer.descri })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('vehículos')

      _modalRef.componentInstance.emitiendo.subscribe((data: Vehiculo) => {
        _modalRef.close()
        resolve({ codigo: data.codveh, descri: data.descri })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalPersonal(filtro: string, isCodigo?: boolean, data?: any[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const _data = data
    const filtrando = isCodigo ? _data.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : _data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro personal.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codigo, descri: extraer.descri })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('personales')

      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codigo, descri: data.descri })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalCuentaAlternativa(filtro: string, isCodigo?: boolean, data?: CuentaAlternativa[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const filtrando = isCodigo ? data.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : data.filter(e => (e.descodigo ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra cuenta alternativa.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codigo, descri: extraer.descodigo })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('cuentas alternativas')

      _modalRef.componentInstance.emitiendo.subscribe((data: CuentaAlternativa) => {
        _modalRef.close()
        resolve({ codigo: data.codigo, descri: data.descodigo })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalTransportista(filtro: string, isCodigo?: boolean, data?: Transportista[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const _data = validaArray(data) ? data : this.sesion.getSession().transportistas;
    const filtrando = isCodigo ? _data.filter(e => (e.codtra ?? '').toString().startsWith(filtro)) : _data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro transportista.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codtra, descri: extraer.descri })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('transportistas')

      _modalRef.componentInstance.emitiendo.subscribe((data: Transportista) => {
        _modalRef.close()
        resolve({ codigo: data.codtra, descri: data.descri })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalCobradores(filtro: string, isCodigo?: boolean, data?: Cobradores[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const filtrando = isCodigo ? data.filter(e => (e.codcob ?? '').toString().startsWith(filtro)) : data.filter(e => (e.nomcob ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro cobrador.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codcob, descri: extraer.nomcob })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('cobradores')

      _modalRef.componentInstance.emitiendo.subscribe((data: Cobradores) => {
        _modalRef.close()
        resolve({ codigo: data.codcob, descri: data.nomcob })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalDirecciones(filtro: string, isCodigo?: boolean, data?: Direcciones[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const filtrando = isCodigo ? data.filter(e => (e.codenv ?? '').toString().startsWith(filtro)) : data.filter(e => (e.direc1 ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'El cliente o proveedor seleccionado no tiene direcciones de envío.')
        reject()
        return
      }

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra dirección.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codenv, descri: extraer.direc1, data: withAdicionalData ? extraer : null })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('direcciones')

      _modalRef.componentInstance.emitiendo.subscribe((data: Direcciones) => {
        _modalRef.close()
        resolve({ codigo: data.codenv, descri: data.direc1, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalPCuentas(filtro: string, isCodigo?: boolean, data?: PlanCuentas[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    if (!data || data.length < 1) {
      const peticion = isCodigo ? this.planCuentaService.findAll(filtro) : this.planCuentaService.findAll(null, filtro)
      try {
        const cuentaFetch = lastValueFrom(peticion)
        data = await cuentaFetch
      } catch (err) {
        data = []
      }
    }

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun plan de cuentas.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.cuenta ?? '').toLowerCase().startsWith(filtro)) : data.filter(e => (e.nombre ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra cuenta.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.cuenta, descri: extraer.nombre, data: withAdicionalData ? extraer : null })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('cuentas')

      _modalRef.componentInstance.emitiendo.subscribe((data: PlanCuentas) => {
        _modalRef.close()
        resolve({ codigo: data.cuenta, descri: data.nombre, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalProyectos(filtro: string, isCodigo?: boolean, data?: TProyectos[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    if (!data || data.length < 1) {
      try {
        const proyectosFetch = lastValueFrom(this.tproyectoService.findAll())
        data = await proyectosFetch
      } catch (err) {
        data = []
      }
    }

    data = data.filter(pr => pr.situac == SITUACIONES_PROYECTO.EMITIDA.codigo)

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun proyecto.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.codigo ?? '').toLowerCase().includes(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro proyecto.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codigo, descri: extraer.descri, data: withAdicionalData ? extraer : null })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('proyectos')

      _modalRef.componentInstance.emitiendo.subscribe((data: TProyectos) => {
        _modalRef.close()
        resolve({ codigo: data.codigo, descri: data.descri, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalCentroCostos(filtro: string, isCodigo?: boolean, data?: CentroCostoResponse[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    if (!data || data.length < 1) {
      try {
        const centroCostosFetch = lastValueFrom(this.centroCostoService.findAll())
        data = await centroCostosFetch
      } catch (err) {
        data = []
      }
    }

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun centro de costo.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.codigo ?? '').toLowerCase().includes(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro centro de costo.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codigo, descri: extraer.descri, data: withAdicionalData ? extraer : null })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('centro de costos')

      _modalRef.componentInstance.emitiendo.subscribe((data: CentroCostoResponse) => {
        _modalRef.close()
        resolve({ codigo: data.codigo, descri: data.descri, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalSubCentroCostos(filtro: string, isCodigo?: boolean, data?: SubcentroCosto[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    if (!data || data.length < 1) {
      const peticion = isCodigo ? this.subCentroCostoService.findSubcentro(null, filtro, null, true) : this.subCentroCostoService.findSubcentro(null, null, filtro, true)
      try {
        const subccoFetch = lastValueFrom(peticion)
        data = await subccoFetch
      } catch (err) {
        data = []
      }
    }

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun sub centro de costo.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.codcli ?? '').toLowerCase().includes(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro sub centro de costo.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codcli, descri: extraer.descri, data: withAdicionalData ? extraer : null })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('subcentro de costos')

      _modalRef.componentInstance.emitiendo.subscribe((data: SubcentroCosto) => {
        _modalRef.close()
        resolve({ codigo: data.codcli, descri: data.descri, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalAfectoIGV(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const afectoIGVData = this.sesion.getTAfectacion() || [];
    const filtrando = isCodigo ? afectoIGVData.filter(e => (e.tipafec ?? '').toString().startsWith(filtro)) : afectoIGVData.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro estado de afecto IGV.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.tipafec, descri: extraer.descri, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('afecto IGV')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.tipafec, descri: data.descri, data })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalCodigoClase(tipdoc: number, clase: number): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const peticion = this.clasesDetalleDocumentoService.findClasesByTipoDocumento(tipdoc, clase, '');
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          if (res.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro código de clase.')
            reject()
            return
          }
          if (res.length == 1) {
            const extraer = res[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descodigo, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

          _modalRef.componentInstance.data.set(res)
          _modalRef.componentInstance.title.set('códigos de clase')
          _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descodigo, data })
            return
          }
          )

          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro código de clase.')
          reject()
        },
      })
    })
  }


  // FLUJO DE CAJA

  async openModalFlujoCaja(filtro: string, isCodigo?: boolean, data?: FlujoCaja[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    if (!data || data.length < 1) {
      try {
        const fetch = lastValueFrom(this.flujoCajaService.findAll())
        data = await fetch
      } catch (err) {
        data = []
      }
    }

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun flujo de caja.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.codflu ?? '').toString().includes(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro flujo de caja.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codflu, descri: extraer.descri, data: extraer })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('flujo de caja')

      _modalRef.componentInstance.emitiendo.subscribe((data: FlujoCaja) => {
        _modalRef.close()
        resolve({ codigo: data.codflu, descri: data.descri, data })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  // UNIDAD DE NEGOCIO

  async openModalUnidadNegocio(filtro: string, isCodigo?: boolean, data?: UnidadNegocio[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    if (!data || data.length < 1) {
      try {
        const fetch = lastValueFrom(this.unidadNegocioService.findAll())
        data = await fetch
      } catch (err) {
        data = []
      }
    }

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ninguna unidad de negocio.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.coduni ?? '').toString().includes(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra unidad de negocio.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.coduni, descri: extraer.descri, data: extraer })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('unidad de negocio')

      _modalRef.componentInstance.emitiendo.subscribe((data: UnidadNegocio) => {
        _modalRef.close()
        resolve({ codigo: data.coduni, descri: data.descri, data })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  // GENERICO SOLO CODIGO, DESCRI

  async openModalGenerico(filtro: string, isCodigo?: boolean, data?: { codigo: any, descri: string }[]): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    const filtrando = isCodigo ? data.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando con otros datos.')
        reject()
        return
      }

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando con otros datos.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codigo, descri: extraer.descri })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('genérico')

      _modalRef.componentInstance.emitiendo.subscribe((data: { codigo: any, descri: string }) => {
        _modalRef.close()
        resolve({ codigo: data.codigo, descri: data.descri })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalAlmacen(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    return new Promise((resolve, reject) => {
      const _data = this.sesion.getAlmacenes();
      const filtrando = isCodigo ? _data.filter(e => (e.codalm ?? '').toString().startsWith(filtro)) : _data.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro almacén.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codalm, descri: extraer.descri })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('almacén')
      _modalRef.componentInstance.emitiendo.subscribe((data) => {
        _modalRef.close()
        resolve({ codigo: data.codalm, descri: data.descri })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalMonedas(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const monedasData = this.sesion.getMonedas() || [];
    const filtrando = isCodigo ? monedasData.filter(e => (e.codmon ?? '').toString().startsWith(filtro)) : monedasData.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra moneda.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codmon, descri: extraer.descri, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('monedas')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codmon, descri: data.descri, data })
        return
      }
      )
      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalVendedores(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const vendedoresData = this.sesion.getVendedores() || [];
    const filtrando = isCodigo ? vendedoresData.filter(e => (e.codven ?? '').toString().startsWith(filtro)) : vendedoresData.filter(e => (e.descven ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro vendedor.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codven, descri: extraer.descven })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('vendedor')
      _modalRef.componentInstance.emitiendo.subscribe((data) => {
        _modalRef.close()
        resolve({ codigo: data.codven, descri: data.descven })
        return
      }
      )
      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalSucursales(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const sucursalesData = this.sesion.getSucursales() || [];
    const filtrando = isCodigo ? sucursalesData.filter(e => (e.codsuc ?? '').toString().startsWith(filtro)) : sucursalesData.filter(e => (e.sucursal ?? '').toLowerCase().includes(filtro))
    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra sucursal.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codsuc, descri: extraer.sucursal, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('sucursales')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codsuc, descri: data.sucursal, data })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalLugarEmision(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const lugaresEmisionData = this.sesion.getlEmisiones() || [];
    const filtrando = isCodigo ? lugaresEmisionData.filter(e => (e.codemi ?? '').toString().startsWith(filtro)) : lugaresEmisionData.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))

    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro lugar de emisión.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codemi, descri: extraer.descri, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('lugar de emisión')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codemi, descri: data.descri, data })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalInventarios(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const inventariosData = this.sesion.getInventarios() || [];
    const filtrando = isCodigo ? inventariosData.filter(e => (e.tipinv ?? '').toString().startsWith(filtro)) : inventariosData.filter(e => (e.dtipinv ?? '').toLowerCase().includes(filtro))
    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro inventario.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.tipinv, descri: extraer.dtipinv, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('tipo de inventario')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.tipinv, descri: data.dtipinv, data })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalUnidadesMedida(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const unidadesMedidaData = this.sesion.getUnidadesMedida() || [];
    const filtrando = isCodigo ? unidadesMedidaData.filter(e => (e.coduni ?? '').toString().startsWith(filtro)) : unidadesMedidaData.filter(e => (e.desuni ?? '').toLowerCase().includes(filtro))
    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra unidad de medida.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.coduni, descri: extraer.desuni, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('unidad de medida')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.coduni, descri: data.desuni, data })
        return
      }
      )
      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalTituloLista(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const tituloListaData = this.sesion.getTituloListas() || [];
    const filtrando = isCodigo ? tituloListaData.filter(e => (e.codtit ?? '').toString().startsWith(filtro)) : tituloListaData.filter(e => (e.titulo ?? '').toLowerCase().includes(filtro))
    return new Promise((resolve, reject) => {
      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro título de lista.')
        reject()
        return
      }
      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codtit, descri: extraer.titulo, data: extraer })
        return
      }
      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('título de lista')
      _modalRef.componentInstance.emitiendo.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codtit, descri: data.titulo, data })
        return
      }
      )

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalCondicionPagoCliente(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.condicionPagoService.findAll();
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codpag ?? '').toString().startsWith(filtro)) : res.filter(e => (e.despag ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra condición de pago.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codpag, descri: extraer.despag, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('condición de pago cliente')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codpag, descri: data.despag, data })
            return
          })
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra condición de pago.')
          reject()
        }
      })
    })
  }

  async openModalTiposCliente(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.tipoInterlocutorService.findAll();
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de cliente.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('tipo de cliente')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de cliente.')
          reject()
        }
      })
    })
  }

  async openModalClasesMercaderia(filtro: string, clase: number, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.articuloService.findCodeByClass(1, clase);
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra clase de mercadería.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('clase de mercadería')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra clase de mercadería.')
          reject()
        }
      })
    })
  }

  async openModalEntidadesFinancieras(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.entidadesService.findAll();
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra entidad financiera.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('entidad financiera')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra entidad financiera.')
          reject()
        },
      })
    })
  }

  async openModalTipoCuentasEntidadFinanciera(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.entidadesService.findAllTipoCuentas();
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de cuenta.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('tipo cuenta de entidad financiera')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de cuenta.')
          reject()
        },
      })
    })
  }

  async openModalDocumentosCobranza(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.documentoCobranzaService.findAll();
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.tipdoc ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro documento de cobranza.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.tipdoc, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('documento cobranza')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.tipdoc, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro documento de cobranza.')
          reject()
        },
      })
    })
  }

  async openModalTiposDocumentos(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.recursosService.getTipoDocumentoForService('', '');
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.tipdoc ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de documento.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.tipdoc, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('tipo de documento')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.tipdoc, descri: data.descri, data })
            return
          })
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro tipo de documento.')
          reject()
        }
      })
    })
  }

  async openModalAlmacenDestino(): Promise<{ codigo: any, descri: string }> {
    const { MdAlmacenDestinoComponent } = await import('@shared/modals/comercial-logistica/features/md-almacen-destino/md-almacen-destino.component')
    return new Promise((resolve, reject) => {
      const _modalRef = this.modalService.open(MdAlmacenDestinoComponent, configModal('sm'))
      _modalRef.componentInstance.emitClose.subscribe((data: any) => {
        _modalRef.close()
        resolve({ codigo: data.codalm, descri: data.descri })
        return
      })
      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }
  async openModalGrupoEconomico(filtro: string, isCodigo?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.clasesClienteService.findAllCodigos('A', 28);
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res) => {
          const filtrando = isCodigo ? res.filter(e => (e.codigo ?? '').toString().startsWith(filtro)) : res.filter(e => (e.descri ?? '').toLowerCase().includes(filtro))
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro grupo económico.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descri, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('grupo económico')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descri, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro grupo económico.')
          reject()
        }
      })
    })
  }

  // contactos

  async openModalContactos(filtro: string, isCodigo?: boolean, data?: Contacto[], withAdicionalData?: boolean): Promise<{ codigo: any, descri: string, data?: any }> {

    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')

    return new Promise((resolve, reject) => {

      if (data.length < 1) {
        this.toast.warning('Advertencia', 'No se encontro ningun contacto.')
        reject()
        return
      }

      const filtrando = isCodigo ? data.filter(e => (e.codcont ?? '').toString().includes(filtro)) : data.filter(e => (e.nomcont ?? '').toLowerCase().includes(filtro))

      if (filtrando.length < 1) {
        this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro contacto.')
        reject()
        return
      }

      if (filtrando.length == 1) {
        const extraer = filtrando[0]
        resolve({ codigo: extraer.codcont, descri: extraer.nomcont, data: withAdicionalData ? extraer : null })
        return
      }

      const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))

      _modalRef.componentInstance.data.set(filtrando)
      _modalRef.componentInstance.title.set('contactos')

      _modalRef.componentInstance.emitiendo.subscribe((data: Contacto) => {
        _modalRef.close()
        resolve({ codigo: data.codcont, descri: data.nomcont, data: withAdicionalData ? data : null })
        return
      })

      _modalRef.result.then(() => {
      }, () => {
        reject()
      })
    })
  }

  async openModalCodigosClases(tipinv: number, clase: number, descodigo: string): Promise<{ codigo: any, descri: string, data?: any }> {
    const { MdAyudaGlobalComponent } = await import('@shared/modals/general/features/md-ayuda-global/md-ayuda-global.component')
    const peticion = this.clasesArticuloManagerService.findCodigosByClass(tipinv, clase, descodigo)
    return new Promise((resolve, reject) => {
      peticion.subscribe({
        next: (res: any) => {
          const filtrando = res
          if (filtrando.length < 1) {
            this.toast.warning('Advertencia', 'No hay resultados, intente buscando otro código de clase.')
            reject()
            return
          }
          if (filtrando.length == 1) {
            const extraer = filtrando[0]
            resolve({ codigo: extraer.codigo, descri: extraer.descodigo, data: extraer })
            return
          }
          const _modalRef = this.modalService.open(MdAyudaGlobalComponent, configModal('lg'))
          _modalRef.componentInstance.data.set(filtrando)
          _modalRef.componentInstance.title.set('código de clase')
          _modalRef.componentInstance.emitiendo.subscribe((data) => {
            _modalRef.close()
            resolve({ codigo: data.codigo, descri: data.descodigo, data })
            return
          }
          )
          _modalRef.result.then(() => {
          }, () => {
            reject()
          })
        },
        error: () => {
          this.toast.warning('Advertencia', 'No hay resultados, intente buscando otra código de clase.')
          reject()
        }
      })
    })
  }
  async buscarLetra (docume: string): Promise<{ codigo:string, data: any }> {
    const peticion = this.actualizaNumerosUnicosService.getDocumentByTypeAndNumber(5,docume)
    return new Promise((resolve, reject) => {
        peticion.subscribe({
          next: (res) => {
            resolve({ codigo: res.numero, data: res })
            return
          },
          error: () => {
             this.toast.warning('Advertencia', 'No se encontró el documento.')
             reject()
          }
        })
    })
  }
}