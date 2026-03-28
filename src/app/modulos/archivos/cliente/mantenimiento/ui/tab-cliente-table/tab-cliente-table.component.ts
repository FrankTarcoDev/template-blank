import { Component, computed, inject, input, model, output } from '@angular/core';
import { Bancos, Clase, DireccionEnvio } from '@cliente/mantenimiento/models/cliente-response.model';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CellRendered, configModal, handleErrorsApi, handleModal, handleSuccessApi, TABLE_EVENTS, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClienteDetalleService } from '@cliente/mantenimiento/data-access/cliente-detalle.service';
import { DETALLE_CLIENTE, getFormInputsDetalleCliente, getKeyDetalleCliente, mapTableHeaderCliente } from '@cliente/mantenimiento/utils/constantes';
import { renderActivoPredeterminado } from '@shared/utils/general/render-table';
import { MdRegistroGenericoComponent } from '@shared/modals/general/features/md-registro-generico/md-registro-generico.component';
import { MdRegisterBancosComponent } from '@cliente/mantenimiento/features/md-register-bancos/md-register-bancos.component';
import { MdRegisterCondicionesComponent } from '@cliente/mantenimiento/features/md-register-condiciones/md-register-condiciones.component';
import { canShowUpdate, getRowClass, hasClassObligaWithoutCodigo } from '@archivos/shared/helpers/clase-obliga';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { ContactoService } from '@archivos/contacto/data-access/contacto.service';
import { firstValueFrom } from 'rxjs';
import { to } from 'shared-tsi';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { keyObligaClases } from '@archivos/shared/utils/constantes';
import { Clases } from '@archivos/shared/models/clase-codigo.model';
import { UbigeoResponse } from '@archivos/shared/models/ubigeo-response';
import { ubigeoResolver } from '@archivos/shared/helpers/ubigeo-resolver';
import { openCrudModal } from '@archivos/shared/helpers/open-crud-modal';

@Component({
  selector: 'app-tab-cliente-table',
  imports: [ButtonComponent, TableUltimateComponent],
  templateUrl: './tab-cliente-table.component.html',
  animations:[fadeInOut]
})

export class TabClienteTableComponent {
  private contactoService = inject(ContactoService)
  private clienteDetalleService = inject(ClienteDetalleService)
  private modalArchivos = inject(ModalsArchivosService)
  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  isUpdate = input<boolean>(false)

  codigo = input<string>()
  data = model<any[]>([])
  haveData = computed(() => (this.data() ?? []).length > 0 )
  key = input<DETALLE_CLIENTE>(DETALLE_CLIENTE.CLASES)
  mantenimiento = input<ARCHIVOS_TYPE>(ARCHIVOS_TYPE.CLIENTE)
  keyIdentity = computed(() => getKeyDetalleCliente(this.key()))

  ubigeoCompleto = computed(() => {
    const data = this.data() ?? []
    return [14, 15, 16].every(clase =>
      data.some(item => item.clase == clase)
    )
  })

  tableHeader = mapTableHeaderCliente
  condicionesCeldas: CellRendered[] = [renderActivoPredeterminado]

  reload = output<void>()
  save = output<void>()

  mapKey = DETALLE_CLIENTE

  mapRegistros = {
    [DETALLE_CLIENTE.CLASES]: () => this.openClases(),
    [DETALLE_CLIENTE.CONDICION_PAGO]: () => this.openCondicionPago(),
    [DETALLE_CLIENTE.CONTACTOS]: () => this.openContacto(),
    [DETALLE_CLIENTE.DIRECCIONES]: () => this.openDireccionEnvio(),
    [DETALLE_CLIENTE.BANCOS]: () => this.openBancos()
  }

  rowClass = (row: Clase) => getRowClass(row)
  hasClassObligaWithoutCodigo = computed(() => hasClassObligaWithoutCodigo(this.data()))

  showUpdate(row:any) {
    if (this.key() === this.mapKey.CONTACTOS && !row.codcli) return false
    return canShowUpdate(row,this.key(),this.mapKey.CLASES,this.data(),keyObligaClases[this.mantenimiento()])
  }

  openRegister() {
    this.mapRegistros[this.key()]()
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openUpdate(data)
    }
  }

  openUpdate(data: Clases) {
    const mapRegistros = {
      [DETALLE_CLIENTE.CLASES]: () => this.openClases(data),
      [DETALLE_CLIENTE.CONDICION_PAGO]: () => this.openCondicionPago(data),
      [DETALLE_CLIENTE.CONTACTOS]: () => this.openContacto(data),
      [DETALLE_CLIENTE.DIRECCIONES]: () => this.openDireccionEnvio(data),
      [DETALLE_CLIENTE.BANCOS]: () => this.openBancos(data)
    }
    mapRegistros[this.key()]()
  }

  openClases(data?: Clases) {
    if (data && [14, 15, 16].includes(data.clase)) {
      this.openUbigeo(data)
      return
    }
    this.modalArchivos.openModalClases(this.mantenimiento(), this.data(), null, null, (result) => this.processClase(result), data, true)
  }

  openUbigeo = (data?: Clase) => this.modalArchivos.openUbigeo(this.data(), (result: UbigeoResponse) => ubigeoResolver(result, this.data), data)

  processClase(dataModal: any) {
    const { accion, sender } = dataModal
    if (accion == 1) {
      this.data.update(after => [...after, sender])
      return
    }
    this.data.update(after => after.map(item => item.clase == sender.clase ? { ...sender } : item))
  }

  async openContacto(data?: Contacto) {
    const edit = !!data
    const modal = edit ? 'lg' : 'md'
    const { MdRegisterContactoComponent } = await import('@contacto/features/md-register-contacto/md-register-contacto.component');
    const _modalRef = this.modalService.open(MdRegisterContactoComponent, configModal(modal))
    _modalRef.componentInstance.update.set(edit)
    if (edit) {
      _modalRef.componentInstance.sender = { ...data, activo: data.activo ? 'S' : 'N' }
    }
    handleModal(_modalRef, (result: Contacto) => this.saveContacto(result, edit))
  }

  async saveContacto(data: Contacto, edit: boolean) {
    if (!edit) {
      const response = await this.lastID()
      if (!response.ok) return
      data.codcont = response.result
    }

    const api = edit ? this.contactoService.update(data) : this.contactoService.save(data)
    const [error, _] = await to(firstValueFrom(api))
    if (error) {
      handleErrorsApi(error, this.alertErrorService)
      return
    }
    this.toast.success('Éxito', `Se ${edit ? 'modificó' : 'registró'} correctamente el contacto.`)
    this.data.update(current => edit ? current.map(item => this.equalsContacto(item, data) ? data : item) : [...current, data])
    if(!edit) this.save.emit()
  }

  private equalsContacto(a: Contacto, b: Contacto) {
    return a.codcont == b.codcont
  } 

  async lastID() {
    const [error, result] = await to(firstValueFrom(this.contactoService.lastID()))
    if (error) {
      this.toast.error('Error', 'No se pudo obtener el último ID de contacto')
      return { ok: false }
    }
    return { ok: true, result }
  }

  /*
  async saveContacto(data: Contacto, codcli: string, edit: boolean) {
     const newData = { ...data, activo: data.activo == 'S'}
     const api = edit ? this.contactoService.updateContacto(data) : this.contactoService.saveContactoComplete(data, codcli, this.mantenimiento())
     const [error, _] = await to(firstValueFrom(api))
     if (error) {
       handleErrorsApi(error, this.alertErrorService)
       return
     }
    this.toast.success('Éxito', `Se ${edit ? 'modificó' : 'registró'} correctamente el contacto.`)
    this.reload.emit()
  } */

  async openDireccionEnvio(data?: DireccionEnvio) {
    const edit = !!data
    const modal = edit ? 'lg' : 'md'
    const { MdRegisterDireccionEnvioComponent } = await import('@cliente/mantenimiento/features/md-register-direccion-envio/md-register-direccion-envio.component');
    const _modalRef = this.modalService.open(MdRegisterDireccionEnvioComponent, configModal(modal))
    _modalRef.componentInstance.sender.codcli = this.codigo()
    _modalRef.componentInstance.update.set(edit)
    if (edit) {
      _modalRef.componentInstance.sender = { ...data }
    }
    handleModal(_modalRef, (result: boolean) => result ? this.reload.emit() : null)
  }

  openCondicionPago(data?: any) {
    openCrudModal({
      component: MdRegisterCondicionesComponent, data,
      init: (instance) => instance.codigosUsados = this.data().map(i => i.codpag),
      updatePredicate: (i, item) => i.codpag == item.codpag
    }, this.modalService, this.data)
  }

  openGenerico(data?: any) {
    const transformaActiva = this.key() == DETALLE_CLIENTE.CONTACTOS
    openCrudModal<any>({
      component: MdRegistroGenericoComponent, data,
      init: (instance) => {
        instance.inputs = this.getInputsRegistro()
        instance.nameMantenimiento = this.key()
        if (data) {
          instance.inputs = getFormInputsDetalleCliente(this.key()).map(input => {
            if (this.key() == DETALLE_CLIENTE.CONTACTOS) {
              if (input.fieldname == 'codcont' || input.fieldname == 'email') {
                return { ...input, disabled: true }
              }
              return input
            } else {
              if (input.fieldname == 'codenv') {
                return { ...input, disabled: true }
              }
              return input
            }
          })
        }
      }, updatePredicate: (i, item) => i[this.keyIdentity()] == item[this.keyIdentity()]
    }, this.modalService, this.data, transformaActiva)
  }

  getInputsRegistro() {
    const inputs = getFormInputsDetalleCliente(this.key())
    return inputs.filter(it => it.fieldname != this.keyIdentity())
  }

  getInputsRegistroV2(edit: boolean = false) {
    const inputs = getFormInputsDetalleCliente(this.key())
    return edit ? inputs : inputs.filter(it => it.fieldname != this.keyIdentity())
  }

  openBancos(data?: Bancos) {
    openCrudModal({
      component: MdRegisterBancosComponent, data,
      init: (instance) => { if (!data) instance.sender.codcli = this.codigo() },
      updatePredicate: (i, item) => i.codban === item.codban && i.tipcta == item.tipcta && i.tipmon == item.tipmon
    }, this.modalService, this.data)
  }

  async confirmDelete(row: any) {
    const codigo = row[this.keyIdentity()]
    const html = `¿Está seguro de eliminar <b>${this.key()} - ${codigo}</b>?`
    const result = await this.alertConfirmationService.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!result) return
    this.delete(row)
  }

  opcional(row: any) {
    if (this.key() == DETALLE_CLIENTE.CLASES && [14, 15, 16].includes(+row.clase)) {
      this.deleteUbigeo()
      return
    }
    this.confirmDelete(row)
  }

  delete(row: any) {
    const codigo = row[this.keyIdentity()]
    const mapApi = {
      [DETALLE_CLIENTE.CLASES]: () => this.clienteDetalleService.deleteDetalle(this.codigo(), codigo, DETALLE_CLIENTE.CLASES),
      [DETALLE_CLIENTE.CONDICION_PAGO]: () => this.clienteDetalleService.deleteDetalle(this.codigo(), codigo, DETALLE_CLIENTE.CONDICION_PAGO),
      [DETALLE_CLIENTE.CONTACTOS]: () => this.clienteDetalleService.deleteDetalle(this.codigo(), codigo, DETALLE_CLIENTE.CONTACTOS, this.mantenimiento()),
      [DETALLE_CLIENTE.DIRECCIONES]: () => this.clienteDetalleService.deleteDetalle(this.codigo(), codigo, DETALLE_CLIENTE.DIRECCIONES),
      [DETALLE_CLIENTE.BANCOS]: () => this.clienteDetalleService.deleteBanco(this.codigo(), row.codban, row.tipcta, row.tipmon)
    }
    mapApi[this.key()]().subscribe({
      next: () => this.handleSuccesDelete(row, codigo),
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }

  async deleteUbigeo() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Deseas eliminar el ubigeo completo (Departamento, Provincia y Distrito)?`,
      showTextarea: false
    })
    if (!motivo) return
    const clasesUbigeo = [14, 15, 16]
    const deleteClase = (clase: number) => this.clienteDetalleService.deleteDetalle(this.codigo(), clase?.toString(), DETALLE_CLIENTE.CLASES)
    const secuencialDelete = async () => {
      for (const clase of clasesUbigeo) {
        await new Promise<void>((resolve, reject) => {
          deleteClase(clase).subscribe({
            next: () => {
              this.data.update(data => data.filter(x => x.clase != clase))
              resolve()
            },
            error: err => reject(err)
          })
        })
      }
    }
    try {
      await secuencialDelete()
      handleSuccessApi(this.toast, () => null, `Se eliminó el ubigeo completo correctamente.`)
    } catch (err) {
      handleErrorsApi(err, this.alertErrorService)
    }
  }

  handleSuccesDelete(row: any, codigo: string) {
    this.toast.success('Éxito', `Se eliminó correctamente.`)
    if (this.key() == 'bancos') {
      this.data.update(after => after.filter(item => !(item.codban === row.codban && item.tipcta == row.tipcta && item.tipmon == row.tipmon)))
      return
    }
    this.data.update(after => after.filter(item => item[this.keyIdentity()] != codigo))
  }

  openVincularContacto = () => this.modalArchivos.openVinculaContactos(this.data(), (data: Contacto) => this.vinculaContacto(data))

  async vinculaContacto(data: Contacto) {
    const newData: Contacto = { ...data, codcli: this.codigo(), correo: data.email }
    this.data.update(current => [...current, newData])
    this.save.emit()
  }

}