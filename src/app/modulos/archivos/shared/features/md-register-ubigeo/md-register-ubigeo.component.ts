import { Component, computed, signal, inject, effect } from '@angular/core';
import { UbigeoResponse } from '@archivos/shared/models/ubigeo-response';
import { SubcentroCostoDetalleService } from '@archivos/subcentro-costo/data-access/subcentro-costo-detalle.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { handleResource, InputComponent, MdGenericoComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-register-ubigeo',
  imports: [MdGenericoComponent, InputComponent],
  templateUrl: './md-register-ubigeo.component.html'
})

export class MdRegisterUbigeoComponent {

  private service = inject(SubcentroCostoDetalleService)

  private readonly activeModal = inject(NgbActiveModal)

  isUpdate: boolean = false

  title = computed(() => `${this.isUpdate ? 'Modificar' : 'Nuevo'} ubigeo`)

  padding = 'pb-2'
  wlabel = 160

  departamento = signal<string>('')
  provincia = signal<string>('')
  distrito = signal<string>('')
  direccion = signal<string>('')

  rxDepartamento = handleResource(() => this.service.findAllUbigeos(14))
  lstDepartamento = computed(() => this.rxDepartamento.value() ?? [])
  haveDepartamento = computed(() => this.lstDepartamento().length > 0)
  selectedDepartamento = computed(() => { return this.lstDepartamento().find(d => d.codigo == this.departamento()) ?? null })

  rxProvincia = handleResource(() => this.service.findUbigeosDetalle(this.departamento()), this.departamento)
  lstProvincia = computed(() => this.rxProvincia.value()?.provincias ?? [])
  haveProvincia = computed(() => this.lstProvincia().length > 0)
  selectedProvincia = computed(() => { return this.lstProvincia().find(p => p.codigo == this.provincia()) ?? null })

  lstDistrito = computed(() => this.lstProvincia()[0]?.distritos ?? [])
  haveDistrito = computed(() => this.lstDistrito().length > 0)
  selectedDistrito = computed(() => { return this.lstDistrito().find(d => d.codigo == this.distrito()) ?? null })

  departamentoChanged = signal(false)
  
  hasDireccion = signal(false)

  constructor() {
    effect(() => {
      if (this.haveDepartamento() && !this.isUpdate) {
        this.departamento.set(this.lstDepartamento()[0].codigo)
      }
    })

    effect(() => {
      if (this.haveProvincia() && (!this.isUpdate || this.departamentoChanged())) {
        this.provincia.set(this.lstProvincia()[0].codigo)
      }
    })

    effect(() => {
      if (this.haveDistrito() && (!this.isUpdate || this.departamentoChanged())) {
        this.distrito.set(this.lstDistrito()[0].codigo)
      }
    })
  }

  save() {
    const sendData: UbigeoResponse = {
      accion: !this.isUpdate ? 1 : 2,
      departamento: { codigo: this.departamento(), descri: this.selectedDepartamento()?.descri ?? '' },
      provincia: { codigo: this.provincia(), descri: this.selectedProvincia()?.provincia ?? '' },
      distrito: { codigo: this.distrito(), descri: this.selectedDistrito()?.distrito ?? '' },
      direccion: this.direccion()
    }
    this.activeModal.close(sendData)
  }
}