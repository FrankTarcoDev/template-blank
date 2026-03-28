import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, CheckBoxComponent, DobleInputComponent, getInputsObligatorios, handleErrorsApi, handleResource, InputComponent, InputConfig, MdGenericoComponent, NavTabsComponent, TabItemComponent, TableData, TableUltimateComponent, ToastService, validarObligatorio } from 'ng-components-tsi';
import { Clase, DireccionEnvio } from '@cliente/mantenimiento/models/cliente-response.model';
import { DireccionEnvioService } from '@cliente/mantenimiento/data-access/direccion-envio.service';
import { FORM_DIRECCION_ENVIO } from '@cliente/mantenimiento/utils/configuracion-detalle';
import { MANTENIMIENTO, to } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { UbigeoResponse } from '@archivos/shared/models/ubigeo-response';
import { ubigeoResolver } from '@archivos/shared/helpers/ubigeo-resolver';

@Component({
  selector: 'app-md-register-direccion-envio',
  imports: [MdGenericoComponent, DobleInputComponent, CheckBoxComponent, InputComponent, NavTabsComponent, TabItemComponent, NgTemplateOutlet, ButtonComponent, TableUltimateComponent],
  templateUrl: './md-register-direccion-envio.component.html',
  styles: ``
})
export class MdRegisterDireccionEnvioComponent {

  private service = inject(DireccionEnvioService)

  readonly toast = inject(ToastService)
  readonly modalArchivos = inject(ModalsArchivosService)
  readonly modal = inject(NgbActiveModal)
  readonly sesion = inject(SesionService)
  readonly alertError = inject(AlertErrorService)
  readonly alertConfirmation = inject(AlertConfirmationService)

  update = signal<boolean>(false)
  loadInfo = computed(() => this.update() ? true : null)
  title = computed(() => this.update() ? 'Modificar dirección de envio' : 'Nueva dirección de envio')
  inputs = computed(() => this.inputsResolver(this.update()))
  typeModal = computed(() => this.update() ? '6' : '2')

  sender: DireccionEnvio = {
    swacti: 'S'
  }

  rxInfo = handleResource(() => this.service.findById(this.sender.codcli, this.sender.codenv), this.loadInfo)
  clases = linkedSignal(() => this.rxInfo.value()?.clases || [])

  ubigeoCompleto = computed(() => {
    const data = this.clases() ?? []
    return [14, 15, 16].every(clase =>
      data.some(item => item.clase == clase)
    )
  })

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'General', active: 1 },
    'clases': { title: 'Clases', active: 2 }
  }

  header: TableData[] = [
    { caption: 'Clase', fieldname: 'clase' },
    { caption: 'Descripción', fieldname: 'desclase' },
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descodigo' }
  ]

  inputsResolver(update: boolean): InputConfig[] {
    if (update) return FORM_DIRECCION_ENVIO.map(i => ['codenv'].includes(i.fieldname) ? { ...i, disabled: true } : i)
    return FORM_DIRECCION_ENVIO.filter(i => i.fieldname != 'codenv')
  }

  async save() {
    if (!this.validar()) return;
    const send = ({ ...this.sender, clases: this.update() ? this.clases() : null })
    this.saveUpdate(send)
  }

  async saveUpdate(sender:DireccionEnvio) {
    const api = this.update() ? this.service.update(sender) : this.service.save(sender)
    const [error, result] = await to(firstValueFrom(api))
    if(error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    if(this.update()) {
      this.modal.close(true)
      return
    }
    this.sender = {...result}
    this.update.set(true)
  }

  validar() {
    const dataRequired = getInputsObligatorios(this.inputs())
    return validarObligatorio(this.sender, dataRequired, this.toast)
  }

  openNuevaClase(data?: any) {
    this.modalArchivos.openModalClases(ARCHIVOS_TYPE.DIRECCION_ENVIO, this.clases(), null, null, (data: any) => this.saveClass(data), data, true)
  }

  openUbigeo = (data?: Clase) => this.modalArchivos.openUbigeo(this.clases(), (result: UbigeoResponse) => ubigeoResolver(result, this.clases), data)

  openClases(data?: Clase) {
    if (data && [14, 15, 16].includes(data.clase)) {
      this.openUbigeo(data)
      return
    }
    this.openNuevaClase(data)
  }

  async saveClass({ accion, sender }) {
    this.clases.update(current => accion == MANTENIMIENTO.REGISTRO
      ? [...current, sender]
      : current.map(c => c.clase == sender.clase ? sender : c))
    const mode = accion == MANTENIMIENTO.REGISTRO ? 'guardada' : 'modificada'
    this.hanldeApi(mode)
  }

  hanldeApi(action: 'guardada' | 'eliminada' | 'modificada') {
    this.toast.success('Exito', `Clase ${action} correctamente`)
  }

  deleteClases(classes: number[]) {
    this.clases.update(current => current.filter(c => !classes.includes(c.clase)))
  }

  deleteResolver(row:Clase) {
    if (row && [14, 15, 16].includes(row.clase)) {
      this.deleteUbigeo()
      return
    }
    this.deleteClase(row)
  }

  async deleteClase(row: Clase) {
    const html = `¿Está seguro de que desea eliminar la clase 
      ${row.clase}-${row.codigo}?`
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({ texto: html, showTextarea: false })
    if (!confirm) return
    this.deleteClases([row.clase])
    this.hanldeApi('eliminada')
  }

  async deleteUbigeo() {
    const motivo = await this.alertConfirmation.mostrarModalConfirmacion({
      texto: `¿Deseas eliminar el ubigeo completo (Departamento, Provincia y Distrito)?`,
      showTextarea: false
    })
    if (!motivo) return
    const clasesUbigeo = [14, 15, 16]
    this.deleteClases(clasesUbigeo)
    this.toast.success('Éxito', `Ubigeo eliminado correctamente`)
  }

}
