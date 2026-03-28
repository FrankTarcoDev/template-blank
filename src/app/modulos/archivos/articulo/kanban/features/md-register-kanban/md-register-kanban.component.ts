import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { DobleInputComponent, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';

@Component({
  selector: 'app-md-register-kanban',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent],
  templateUrl: './md-register-kanban.component.html'
})

export class MdRegisterKanbanComponent {

  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  isUpdate = signal<boolean>(false)
  title = computed(() => `${this.isUpdate() ? 'Modificar' : 'Nuevo'} kanban`)

  padding = 'pb-1'
  wlabel = 150

  inventariosList = this.sesion.getInventarios()
  almacenesList = computed(() => (this.sesion.getAlmacenes() ?? []).filter(l => l.activo && l.tipinv == this.sender().tipinv))

  sender = signal({
    codkan: '',
    deskan: '',
    swacti: 'S',
    tipinv: null,
    codalm: null,
  })

  dataEdit: any = null

  ngOnInit() {
    if (this.dataEdit) {
      this.sender.set({ ...this.dataEdit })
    }
  }

  onChangeTipinv(value: number) {
    const first = this.almacenesList()[0]
    this.sender.update(data => ({ ...data, tipinv: value, codalm: first ? first.codalm : null }))
  }

  save() {
    if (!this.validate()) return
    this.modalService.close(this.sender())
  }

  validate(): boolean {
    const data = this.sender()
    const required = {
      codkan: 'Código',
      deskan: 'Descripción',
      tipinv: 'Tipo de inventario',
      codalm: 'Almacén'
    }
    const empty = Object.keys(required).find(key => !data[key as keyof typeof data])
    if (!empty) return true
    this.toast.error('Error', `El campo ${required[empty as keyof typeof required]} es obligatorio`)
    return false
  }
}