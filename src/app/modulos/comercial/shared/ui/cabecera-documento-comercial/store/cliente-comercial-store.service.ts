import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { SesionService } from 'core-tsi';
import { DetalleCredito } from 'ng-components-tsi';
import { FACTORES, getFirstItem, getValueOfList, validaArray } from 'shared-tsi';

@Injectable({
  providedIn: 'root'
})

export class ClienteComercialStoreService {

  readonly condicionesPago = signal<any[]>([])
  readonly direccionesEnvio = signal<any[]>([])
  readonly allVendedor = signal(false)

  readonly direcciones = signal<string[]>([])
  readonly tipoInputDirecciones = signal<'text' | 'select'>('text')
  readonly tipoInputContacto = signal<'text' | 'select'>('text')
  readonly contactos = signal<string[]>([])

  readonly disabledDirecciones = signal(true)
  readonly disabledContactos = signal(true)
  readonly disabledDesenv = signal(false)
  readonly disabledDident = signal(true)
  readonly disabledConPago = signal(true)
  readonly disabledVendedor = signal(true)

  private contactosClient = signal<any[]>([])

  readonly tiposIdentidad = signal<any[]>([]);
  private readonly sesion = inject(SesionService)
  readonly isVisibleTabVencimientos = signal(false);
  private incluyeFleteSeguroEnComprobanteExportacion = this.sesion.getFactorByKey(FACTORES.incluyeFleteYSeguroEnComprobanteDeExportacion.key);

  loadFromCliente(data: any, sender: WritableSignal<HeaderDataSender>, isDelete = false, cargaInicial = false) {
    this.asignarDatosBasicos(data, sender)
    this.asignarDirecciones(data, sender, cargaInicial)
    this.asignarContactos(data, sender, cargaInicial)
    this.asignarCondicionesPago(data, sender, cargaInicial)
    this.asignarDireccionEnvio(data, sender, cargaInicial)
    this.asignarClases(data, sender)
    this._asignarDocumentosIdentidad(data);
    if (!cargaInicial) {
      sender.update(olddata => ({ ...olddata, codven: data.codven ?? null }))
      this.disabledVendedor.set(false)
    }
    this.condicionesPago.set(isDelete ? [] : (data.condicionespago ?? []))
    this.direccionesEnvio.set(isDelete ? [] : (data.direccionesenvio ?? []))
    sender.update(olddata => ({ ...olddata, tiporegret: data.tiporegret ?? null }))
    this.permiteMostrarTabVencimientos(sender);
  }

  private asignarDatosBasicos(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!cargaInicial) {
      sender.update(olddata => ({ ...olddata, telef: data.telefono ?? null }))
    }
    sender.update(olddata => ({ ...olddata, codtit: data.codtit ?? null, dident: data.dident ?? null, razonc: data.razonc ?? null, tident: data.tident ?? null }))
  }

  private asignarDirecciones(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!data) return
    const direccionesClient = this.createArrayDireccion(data.direc1, data.direc2)
    if (direccionesClient.length > 0) {
      if (!cargaInicial) {
        sender.update(olddata => ({ ...olddata, direc: getFirstItem<string>(direccionesClient) }))
      }
      this.direcciones.set(direccionesClient)
      this.tipoInputDirecciones.set('select')
      this.disabledDirecciones.set(false)
    }
  }

  private asignarContactos(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!data) return
    const contactosClient = data?.contactos ?? []
    this.contactosClient.set(contactosClient)
    if (contactosClient.length > 0) {
      const defecto = getFirstItem<any>(contactosClient)
      if (!cargaInicial) {
        if (defecto) {
          this.tomarValoresContactos(sender, defecto)
        }
      } else {
        if (sender().contacto == null) {
          this.tomarValoresContactos(sender, defecto)
        }
      }
      this.contactos.set(contactosClient.map(con => con.nomcont))
      this.tipoInputContacto.set('select')
      this.disabledContactos.set(false)
    }
  }

  tomarValoresContactos(sender: WritableSignal<HeaderDataSender>, data?: any) {
    const contactos = this.contactosClient() ?? []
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

  private asignarCondicionesPago(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    const defecto = getValueOfList(data.condicionespago, true, 'predeterminado')
    if (!cargaInicial) {
      if (defecto) {
        sender.update(olddata => ({ ...olddata, condipag: defecto.codpag }))
        this.tomarValoresCondicionPago(sender, defecto)
      }
    } else {
      this.disabledConPago.set(false);
    }
  }

  tomarValoresCondicionPago(sender: WritableSignal<HeaderDataSender>, data?: any) {
    const encontrar = data ? data : getValueOfList(this.condicionesPago(), sender().condipag, 'codpag')
    const obligaDocPadre = encontrar ? encontrar.obligaDocPadre : false
    const permiteCancelacionAutomatica = encontrar ? encontrar.permitecancelacionrapida : false
    this.disabledConPago.set(false)
    sender.update(last => ({ ...last, obligaDocPadre, permiteCancelacionAutomatica }))
    this.permiteMostrarTabVencimientos(sender);
  }

  private asignarDireccionEnvio(data: any, sender: WritableSignal<HeaderDataSender>, cargaInicial?: boolean): void {
    if (!data) return
    const direccionList = data?.direccionesenvio ?? []
    if (direccionList.length > 0) {
      if (!cargaInicial) {
        const primeraDireccion = getFirstItem<any>(direccionList)
        sender.update(olddata => ({
          ...olddata,
          codenv: primeraDireccion ? (primeraDireccion.codenv ?? '') : '',
          direc1: primeraDireccion ? (primeraDireccion.direc1 ?? '') : '',
          desenv: primeraDireccion ? (primeraDireccion.descri ?? '') : ''
        }))
      }
      this.disabledDesenv.set(true)
    } else {
      if (!cargaInicial) {
        sender.update(olddata => ({ ...olddata, codenv: null, direc1: '', desenv: '' }))
      }
      this.disabledDesenv.set(false)
    }
  }

  private asignarClases(data: any, sender: WritableSignal<HeaderDataSender>): void {
    if (validaArray(data.clases)) {
      const obtenerPorcentajePercepcion = data.clases.find(item => item.clase == 23)
      const obtenerClase22 = data.clases.find(item => item.clase == 22)
      const montoIgv = !obtenerClase22 ? sender().monigv : (obtenerClase22.codigo == 'S' ? 0 : 18)
      const esClienteExtranjero = obtenerClase22 ? (obtenerClase22.codigo == 'S') : false
      const swtrans = esClienteExtranjero && this.incluyeFleteSeguroEnComprobanteExportacion ? 1 : 0;
      sender.update(last => ({ ...last, codperce: obtenerPorcentajePercepcion ? obtenerPorcentajePercepcion.codigo : null, monigv: montoIgv, exoneradoIGV: obtenerClase22.descodigo ?? null, esClienteExtranjero, ...(esClienteExtranjero ? { swtrans } : {}) }))
    }
  }

  limpiarDatos(sender: WritableSignal<HeaderDataSender>): void {
    sender.update(item => ({
      ...item,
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
      esClienteExtranjero: false,
      swtrans: null,
      flete: null,
      gasadu: null,
      seguro: null,
      prevenRedondeo: 0,
      fechaOrdCompra: null,
      numeroOrdCompra: null,
      contactoOrdCompra: null,
      numero: null,
      proyec: null,
      glossext: '',
      comprobanteOrigen: null,
      diasLetras: [],
      refere: null,
      comentario: null,
      ubigeo: null,
      direccionManual: null,
      direc1: null
    }))
    this.direcciones.set([])
    this.contactos.set([])
    this.tipoInputDirecciones.set('text')
    this.tipoInputContacto.set('text')
    this.disabledDirecciones.set(true)
    this.disabledContactos.set(true)
    this.disabledDesenv.set(false)
    this.disabledConPago.set(true)
    this.disabledVendedor.set(true)
    this.tiposIdentidad.set([]);
    this.direccionesEnvio.set([])
  }

  loadSaldoByCliente(clienteService: ClienteService, codcli: string, changeData: (d: DetalleCredito) => void) {
    clienteService.findSaldoByCliente(codcli).subscribe({
      next: (res) => changeData(res)
    })
  }

  private createArrayDireccion(direc1: string, direc2: string): string[] {
    return [direc1, direc2].filter(dir => dir?.trim())
  }
  private _asignarDocumentosIdentidad(data: any): void {
    if (!data) return;
    const tiposIdentidad = this.sesion.getIdentidades();
    this.tiposIdentidad.set(tiposIdentidad);
    switch (data.codtpe) {
      case 1: {
        const tident = data.tident?.trim();
        const nrodni = data.nrodni;
        let tipos = [];
        switch (tident) {
          case '00':
            tipos = nrodni != null ? ['00', '01'] : ['00'];
            break;
          case '01':
            tipos = ['01'];
            break;
          case '04':
            tipos = nrodni != null ? ['04', '01'] : ['04'];
            break;
          case '06':
            tipos = nrodni != null ? ['06', '01'] : ['06'];
            break;
          case '07':
            tipos = nrodni && nrodni.length > 0 ? ['07', '01'] : ['07'];
            break;
          case 'A':
          case 'A ':
            tipos = nrodni && nrodni.length > 0 ? ['A ', '01'] : ['A '];
            break;
          default:
            tipos = [];
        }
        this.tiposIdentidad.set(tiposIdentidad.filter(dt => tipos.includes(dt.tident?.trim())));
        break;
      }
      case 2:
        if (data.tident?.trim() == '06') {
          this.tiposIdentidad.set(tiposIdentidad.filter(dt => dt.tident?.trim() == '06'));
        }
        break;
    }
  }

  permiteMostrarTabVencimientos(sender: WritableSignal<HeaderDataSender>): void {
    const { tipdoc, condipag } = sender();

    if (tipdoc != 1 && tipdoc != 7) {
      this.isVisibleTabVencimientos.set(false);
      sender.update(data => ({ ...data, diasLetras: [] }));
      return;
    }

    if (tipdoc == 7) {
      this.isVisibleTabVencimientos.set(true);
    } else {
      const condicionPago = getValueOfList(this.condicionesPago(), condipag, 'codpag');
      this.isVisibleTabVencimientos.set(condicionPago?.canjlet == 'S');
    }

    sender.update(data => ({ ...data, diasLetras: this.isVisibleTabVencimientos() ? [{ dias: null, fvenci: '', dia: null, importe: null }] : [] }));
  }
}