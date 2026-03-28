import { Component, computed, inject, signal } from '@angular/core';
import { AlertErrorService, DobleInputComponent, handleErrorsApi, InputComponent, MdGenericoComponent, ToastService, validarObligatorio } from 'ng-components-tsi';
import { EntidadesService } from '@entidades/data-access/entidades.service';
import { Bancos } from '@cliente/mantenimiento/models/cliente-response.model';
import { rxResource } from '@angular/core/rxjs-interop';
import { SesionService } from 'core-tsi';
import { validarVacioAndNull } from 'shared-tsi';
import { ClienteDetalleService } from '@cliente/mantenimiento/data-access/cliente-detalle.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { FORM_INFO_MANTENIMIENTO_CLIENTE_BANCOS_INPUTS } from '@archivos/cliente/mantenimiento/utils/configuracion';

@Component({
  selector: 'app-md-register-bancos',
  imports: [MdGenericoComponent, DobleInputComponent, InputComponent],
  templateUrl: './md-register-bancos.component.html'
})

export class MdRegisterBancosComponent {

  private entidadesService = inject(EntidadesService)
  private clienteDetalleService = inject(ClienteDetalleService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  dataEdit: Bancos = null
  isUpdate = signal(false)
  title = computed(() => `${this.isUpdate() ? 'Modificar' : 'Nuevo'} banco`)

  padding = 'pb-1'
  wlabel = 100

  lstMonedas = this.sesion.getMonedas()
  
  rxEntidades = rxResource({ loader: () => this.entidadesService.findAll() })
  lstEntidades = computed(() => this.rxEntidades.value() ?? [])

  rxTipoCuentas = rxResource({ loader: () => this.entidadesService.findAllTipoCuentas() })
  lstTipoCuentas = computed(() => this.rxTipoCuentas.value() ?? [])

  sender: Bancos = {
    codban: null,
    tipcta: null,
    tipmon: null,
    cuenta: null
  }
  disabledTipoCuentas = signal<boolean>(false)
  disabledMoneda = signal<boolean>(true)

  inputs = FORM_INFO_MANTENIMIENTO_CLIENTE_BANCOS_INPUTS

  ngOnInit() {
    if (this.dataEdit) {
      this.sender = { ...this.dataEdit }
    }
  }

  blurFinanciera = () => {
    if (!validarVacioAndNull(this.sender.codban)) {
      this.disabledTipoCuentas.set(true)
      return
    }
    const encontrar = this.lstEntidades().find(item => Number(item.codigo) == this.sender.codban)
    if (encontrar) {
      this.disabledTipoCuentas.set(false)
      return
    }
    this.toast.error('Error', `La entidad financiera ${this.sender.codban} no existe.`)
    this.disabledTipoCuentas.set(true)
  }

  blurCuenta = () => {
    if (!validarVacioAndNull(this.sender.tipcta)) {
      this.disabledMoneda.set(true)
      return
    }
    const encontrar = this.lstTipoCuentas().find(item => Number(item.codigo) == this.sender.tipcta)
    if (encontrar) {
      this.disabledMoneda.set(false)
      return
    }
    this.toast.error('Error', `El tipo de cuenta ${this.sender.tipcta} no existe.`)
    this.disabledMoneda.set(true)
  }

  validation(): boolean {
    const listConfiguracion = Object.values(this.inputs).filter((item: any) => item.required)
    if (!validarObligatorio(this.sender, listConfiguracion, this.toast)) return false
    return true
  }

  save() {
    if (!this.validation()) return
    const service$ = this.isUpdate() ? this.clienteDetalleService.updateBanco(this.sender) : this.clienteDetalleService.saveBanco(this.sender)
    service$.subscribe({
      next: () => {
        this.activeModal.close(this.sender)
        const message = this.isUpdate() ? 'modificó' : 'registró'
        this.toast.success('Éxito', `Se ${message} el banco correctamente.`)
      },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}
