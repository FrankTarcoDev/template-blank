import { Component, computed, inject, signal } from "@angular/core"
import { NgbActiveModal } from "@ng-bootstrap/ng-bootstrap"
import { DobleInputComponent, getInputsObligatorios, InputComponent, MdGenericoComponent, ToastService, CheckBoxComponent, validarObligatorio, InputConfig } from "ng-components-tsi"

@Component({
  selector: 'app-md-registro-generico',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent, CheckBoxComponent],
  templateUrl: './md-registro-generico.component.html'
})
export class MdRegistroGenericoComponent {
  private modalService = inject(NgbActiveModal)
  private toast = inject(ToastService)

  nameMantenimiento = 'Contacto'
  dataEdit: any = null
  isUpdate = signal(false)
  customType = signal< '1' | '3' | '4' | ''>('')
  customTitle = signal('')
  type = computed(() => this.customType() || (this.isUpdate() ? '6' : '2'))
  title = computed(() => this.customTitle() || (this.isUpdate() ? `Modificar ${this.nameMantenimiento}` : `Nuevo ${this.nameMantenimiento}`))
  sender = {
    swacti: 'S',
    activo: 'S'
  }

  inputs: InputConfig[] = []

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
