import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { MdGenericoComponent, DobleInputComponent, CheckBoxComponent, InputComponent, NavTabsComponent, TabItemComponent, InputConfig, getInputsObligatorios, validarObligatorio, ToastService, handleResource, ButtonComponent, TableUltimateComponent, TableData, handleErrorsApi, AlertErrorService, AlertConfirmationService } from "ng-components-tsi";
import { NgTemplateOutlet } from '@angular/common';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { ContactoService } from '../../data-access/contacto.service';
import { SesionService } from 'core-tsi';
import { to } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { Contacto } from '@archivos/contacto/models/contacto.model';
import { FORM_CONTACTO } from '@archivos/contacto/utils/config';
import { ClaseContacto } from '@archivos/contacto/models/contacto-clase.model';
import { ContactoDetalleService } from '@archivos/contacto/data-access/contacto-detalle.service';
import { ContactoManagerService } from '@archivos/contacto/data-access/contacto-manager.service';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ModalsArchivosService } from '@archivos/shared/data-access/modals-archivos.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';

@Component({
  selector: 'app-md-register-contacto',
  imports: [MdGenericoComponent, DobleInputComponent, CheckBoxComponent, InputComponent, NavTabsComponent, TabItemComponent, NgTemplateOutlet, ButtonComponent, TableUltimateComponent],
  templateUrl: './md-register-contacto.component.html',
  styles: ``,
  animations:[fadeInOut]
})
export class MdRegisterContactoComponent {

  service = inject(ContactoService)
  manager = inject(ContactoManagerService)
  service_detalle = inject(ContactoDetalleService)

  readonly toast = inject(ToastService)
  readonly modalArchivos = inject(ModalsArchivosService)
  readonly modal = inject(NgbActiveModal)
  readonly sesion = inject(SesionService)
  readonly alertError = inject(AlertErrorService)
  readonly alertConfirmation = inject(AlertConfirmationService)

  update = signal<boolean>(false)
  mantenimientoMode = signal<boolean>(false)
  loadInfo = computed(() => this.update() ? true : null)
  title = computed(() => this.update() ? 'Modificar contactos' : 'Nuevo contacto')
  inputs = computed(() => this.inputsResolver(this.update()))
  typeModal = computed(() => this.update() ? '6' : '2')

  sender: Contacto = {
    activo: 'S'
  }

  rxInfo = handleResource(() => this.manager.findById(this.sender.codcli, this.sender.codcont), this.loadInfo)
  clases = linkedSignal(() => this.rxInfo.value()?.clases || [])
  haveData = computed(() => (this.clases() ?? []).length > 0)

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'General', active: 1 },
    'clases': { title: 'Clases', active: 2 }
  }

  header: TableData[] = [
      { caption: 'Clase', fieldname: 'clase' },
      { caption: 'Descripción', fieldname: 'claseDesc' },
      { caption: 'Código', fieldname: 'codigo' },
      { caption: 'Descripción', fieldname: 'codigoDesc' }
  ]

  inputsResolver(update: boolean): InputConfig[] {
    if (update) return FORM_CONTACTO.map(i => ['codcont', 'email'].includes(i.fieldname) ? { ...i, disabled: true } : i)
    return FORM_CONTACTO.filter(i => i.fieldname != 'codcont')
  }

  save() {
    if (!this.validar()) return;
    this.modal.close(({...this.sender, activo: this.sender.activo == 'S'}))
  }

  validar() {
    const dataRequired = getInputsObligatorios(this.inputs())
    return validarObligatorio(this.sender, dataRequired, this.toast)
  }

  openNuevaClase() {
    this.modalArchivos.openModalClases(ARCHIVOS_TYPE.CONTACTOS, [], null, null, (data: any) => this.saveClass(data.sender))
  }

  async saveClass(row: any){
    const {clase, codigo} = row
    const nuevo:ClaseContacto = ({clase, codigo, codcli:this.sender.codcli, codcont: this.sender.codcont, usuari: this.sesion.getCodUser()})
    const [ error, _] = await to(firstValueFrom(this.service_detalle.saveClass(nuevo)))
    this.hanldeApi('guardada', error)
  }

  async deleteClase(row: ClaseContacto) {
    const html = `¿Está seguro de que desea eliminar la clase 
      ${row.clase}-${row.codigo}?`
    const confirm = await this.alertConfirmation.mostrarModalConfirmacion({texto: html, showTextarea:false})
    if(!confirm) return
    const [ error, _] = await to(firstValueFrom(this.service_detalle.deleteClass(this.sender.codcli, this.sender.codcont, row.clase, +row.codigo)))
    this.hanldeApi('eliminada', error)
  }

  hanldeApi(action: 'guardada' | 'eliminada', error: any) {
    if(error) handleErrorsApi(error, this.alertError)
    else{
      this.toast.success('Exito',`Clase ${action} correctamente`)
      this.rxInfo.reload()
    }
  }
}
