import { JsonPipe, NgTemplateOutlet } from "@angular/common"
import { Component, computed, inject, signal } from "@angular/core"
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap"
import { getInputsObligatorios, InputConfig, ToastService, validarObligatorio, MdGenericoComponent, DobleInputComponent, CheckBoxComponent, InputComponent, NavTabsComponent, TabItemComponent, handleResource } from "ng-components-tsi"
import { TabSubcentroCostoTableComponent } from "@archivos/subcentro-costo/ui/tab-subcentro-costo-table/tab-subcentro-costo-table.component";
import { ClienteDetalleService } from "@archivos/cliente/mantenimiento/data-access/cliente-detalle.service";
import { DETALLE_CLIENTE } from "@archivos/cliente/mantenimiento/utils/constantes";
import { ARCHIVOS_TYPE } from "@archivos/archivos-shared/utils/constantes-mantenimientos";
import { EMPTY } from "rxjs";

@Component({
  selector: 'app-md-registro-tab-generico',
  imports: [MdGenericoComponent, DobleInputComponent, CheckBoxComponent, InputComponent, NavTabsComponent, TabItemComponent, NgTemplateOutlet],
  templateUrl: './md-registro-tab-generico.component.html',
  styles: ``
})
export class MdRegistroTabGenericoComponent {

  private modalService = inject(NgbActiveModal)
  private toast = inject(ToastService)
  private clienteDetalleService = inject(ClienteDetalleService)

  nameMantenimiento = 'Contacto'
  key: DETALLE_CLIENTE = DETALLE_CLIENTE.CONTACTOS
  codcli: string = ''
  codigo: string = ''
  dataEdit: any = null
  isUpdate = signal(false)
  title = computed(() => this.isUpdate() ? `Modificar ${this.nameMantenimiento}` : `Nuevo ${this.nameMantenimiento}`)
  sender = {
    swacti: 'S',
    activo: 'S'
  }

  rxClases = handleResource(() => this.isUpdate() ? this.clienteDetalleService.findAllClasesByDetalle(this.codcli, this.codigo ,this.key) : EMPTY)
  lstClases = computed(() => this.rxClases.value() ?? [])

  inputs: InputConfig[] = []

  activeTab = signal<number>(1)
  dataTab = {
    'general': { title: 'General', active: 1 },
    'clases': { title: 'Clases', active: 2 }
  }

  ngOnInit() {
    if (this.dataEdit) {
      this.sender = { ...this.dataEdit }
    }
  }
  save() {
    if (!this.validar()) return;
    this.modalService.close(this.sender)
  }

  validar() {
    const dataRequired = getInputsObligatorios(this.inputs)
    return validarObligatorio(this.sender, dataRequired, this.toast)
  }

}
