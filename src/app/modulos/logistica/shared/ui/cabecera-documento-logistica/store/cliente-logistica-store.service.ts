import { computed, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { createArrayDireccion } from '@shared/modulos/comercial-logistica/utils/funciones';
import { fechaActual, getFirstItem, getValueOfList, validaArray } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class ClienteLogisticaStoreService {

  readonly condicionesPagoList = signal<any[]>([])
  readonly direcGeneralList = signal<string[]>([])
  readonly direcCompraList = signal<string[]>([])
  readonly direcCompraCompleteList = signal<any[]>([])
  readonly contactosList = signal<string[]>([])

  readonly tipoInputDirecGeneral = signal<'text' | 'select'>('text')
  readonly tipoInputDirecCompra = signal<'text' | 'select'>('text')
  readonly tipoInputContacto = signal<'text' | 'select'>('text')

  readonly disabledDirecGeneral = signal(true)
  readonly disabledDirecCompra = signal(true)
  readonly disabledContactos = signal(true)
  readonly disabledDesenv = signal(true)
  readonly disabledDident = signal(true)

  private contactosClientList = signal<any[]>([])

  loadFromCliente(data: any, sender: WritableSignal<HeaderDataSender>, isDelete = false, cargaInicial = false, notAsignDirecciones = true) {
    this.assignBasicData(data, sender)
    this.assignContactos(data)
    this.assignCondicionesPago(data, sender, cargaInicial)
    this.assignClases(data, sender)
    this.assignDireccionEnvio(data, sender, cargaInicial)
    if (!notAsignDirecciones) this.assignDirecciones(data, sender, cargaInicial)
    this.condicionesPagoList.set(isDelete ? [] : (data.condicionespago ?? []))
  }

  private assignBasicData(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!cargaInicial) sender.update(olddata => ({ ...olddata, telef: data.telefono ?? null }))
    sender.update(olddata => ({
      ...olddata, codtit: data.codtit ?? null, codtitcom: data.codtitcom ?? null, dident: data.dident ?? null, razonc: data.razonc ?? null,
      tident: data.tident ?? null, tiporegret: data.tiporegret ?? null, condipag: data.codpag ?? null, ...(data.codven != null && { codven: data.codven })
    }))
  }

  private assignContactos(data: any): void {
    if (!data) return
    const contactosClient = data?.contactos ?? []
    this.contactosClientList.set(contactosClient)
    if (contactosClient.length > 0) {
      this.contactosList.set(contactosClient.map(con => con.nomcont))
      this.tipoInputContacto.set('select')
      this.disabledContactos.set(false)
    }
  }

  private assignCondicionesPago(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    const defecto = getValueOfList(data.condicionespago, true, 'predeterminado')
    if (!cargaInicial) {
      if (defecto) {
        sender.update(olddata => ({ ...olddata, condipag: defecto.codpag }))
        this.handleCondicionPago(sender, defecto)
      }
    }
  }

  private assignClases(data: any, sender: WritableSignal<HeaderDataSender>): void {
    if (validaArray(data.clases)) {
      const porcentajePercepcion = data.clases.find(item => item.clase == 23)
      const clase22 = data.clases.find(item => item.clase == 22)
      const montoIgv = !clase22 ? sender().monigv : (clase22.codigo == 'S' ? 0 : 18)
      const esClienteExtranjero = clase22 ? (clase22.codigo == 'S') : false
      sender.update(last => ({ ...last, codperce: porcentajePercepcion ? porcentajePercepcion.codigo : null, monigv: montoIgv, exoneradoIGV: clase22?.descodigo ?? null, esClienteExtranjero }))
    }
  }

  assignDireccionEnvio(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!data) return
    const direcciones = data?.direccionesenvio ?? []
    const direccionesClient: string[] = direcciones.map((d: any) => d?.direc1).filter(Boolean)
    this.disabledDirecCompra.set(false)
    if (direccionesClient.length > 0) {
      const primeraDireccion = direcciones.find(
        (d: any) => d?.direc1 == direccionesClient[0]
      )
      if (!cargaInicial && primeraDireccion) {
        sender.update(olddata => ({ ...olddata, codenv: primeraDireccion.codenv ?? null, desenv: primeraDireccion.direc1 ?? null }))
      }
      this.direcCompraList.set(direccionesClient)
      this.direcCompraCompleteList.set(direcciones)

      const desenvActual = sender().desenv
      const existeEnLista = direccionesClient.includes(desenvActual)
      if (desenvActual && !existeEnLista) {
        this.tipoInputDirecCompra.set('text')
      } else {
        this.tipoInputDirecCompra.set('select')
      }
    }
  }

  assignDirecciones(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!data) return
    const direccionesClient = createArrayDireccion(data.direc1, data.direc2)
    if (direccionesClient.length > 0) {
      if (!cargaInicial) {
        sender.update(olddata => ({ ...olddata, direc: getFirstItem<string>(direccionesClient) }))
        this.tipoInputDirecGeneral.set('select')
      } else {
        const existInList = direccionesClient.includes(sender().direc)
        this.tipoInputDirecGeneral.set(!existInList ? 'text' : 'select')
      }
      this.direcGeneralList.set(direccionesClient)
      this.disabledDirecGeneral.set(false)
    }
  }

  assignContactoGeneralValue(sender: WritableSignal<HeaderDataSender>, data?: any) {
    const contactos = this.contactosClientList() ?? []
    let contactoData: any = null
    if (data) {
      contactoData = data
    } else {
      const contactoNombre = sender().contacto
      contactoData = contactos.find((c: any) => c.nomcont == contactoNombre)
    }
    const contacto = contactoData?.nomcont ?? ''
    const emailcontacto = contactoData?.email ?? ''
    const codigoContacto = contactoData?.codcont ?? ''
    sender.update(data => ({ ...data, contacto, emailcontacto, codigoContacto }))
  }

  assignContactoGeneralValueByEmail(sender: WritableSignal<HeaderDataSender>, email?: string): void {
    if (!email) return
    const contactos = this.contactosClientList() ?? []
    const contactoData = contactos.find((c: any) => c.email?.toLowerCase() == email.toLowerCase())
    if (!contactoData) return
    sender.update(data => ({
      ...data,
      contacto: contactoData.nomcont ?? '',
      emailcontacto: contactoData.email ?? '',
      codigoContacto: contactoData.codcont ?? ''
    }))
  }

  handleCondicionPago(sender: WritableSignal<HeaderDataSender>, data?: any) {
    const element = data ? data : getValueOfList(this.condicionesPagoList(), sender().condipag, 'codpag')
    const obligaDocPadre = element ? element.obligaDocPadre : false
    const permiteCancelacionAutomatica = element ? element.permitecancelacionrapida : false
    sender.update(last => ({ ...last, obligaDocPadre, permiteCancelacionAutomatica }))
  }

  handleDireccion(sender: WritableSignal<HeaderDataSender>): void {
    const desenv = sender().desenv
    if (!desenv) return
    const existInList = this.direcCompraList()?.some(d => d == desenv)
    if (!existInList) return
    const direccionEncontrada = this.direcCompraCompleteList().find((d: any) => d?.direc1 == desenv)
    if (!direccionEncontrada) return
    sender.update(olddata => ({ ...olddata, codenv: direccionEncontrada.codenv ?? null }))
  }

  buildIcon(signal: Signal<'text' | 'select'>) {
    return computed(() => signal() == 'select' ? 'fas fa-times' : 'fa-solid fa-pen')
  }

  cleanDataGeneral(sender: WritableSignal<HeaderDataSender>): void {
    sender.update(item => ({
      ...item,
      id: 'I',
      codcli: '',
      descli: '',
      dident: '',
      tident: '',
      telef: '',
      razonc: '',
      direc: '',
      contacto: '',
      emailcontacto: '',
      condipag: null,
      codenv: null,
      desenv: '',
      codven: null,
      codperce: null,
      codtrans1: null,
      codtrans2: null,
      destrans1: null,
      destrans2: null,
      codcob: null,
      descob: null,
      swtrans: null,
      flete: null,
      gasadu: null,
      seguro: null,
      tiporegret: null,
      exoneradoIGV: null,
      refere: null,
      relacions: null,
      documentorelacionado: null,
      ordCompra: null,
      fechaOrdCompra: fechaActual,
      factura: null,
      fecFactura: fechaActual,
      gremision: null,
      fecGremision: fechaActual,
      fentreg: fechaActual,
      contenedor: null,
      observ: null,
      comentario: null,
      situacNombre: null,
      periodo: null,
      numint: null,
      numero: null,
      esClienteExtranjero: false,
      simbolo: null,
      codmon: null
    }))
    this.direcGeneralList.set([])
    this.direcCompraList.set([])
    this.contactosList.set([])
    this.tipoInputDirecGeneral.set('text')
    this.tipoInputDirecCompra.set('text')
    this.tipoInputContacto.set('text')
    this.disabledDirecGeneral.set(true)
    this.disabledDirecCompra.set(true)
    this.disabledContactos.set(true)
    this.disabledDesenv.set(false)
  }
}