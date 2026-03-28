import { Component, computed, effect, inject, signal } from '@angular/core';
import { AlertErrorService, ButtonComponent, handleErrorsApi, handleSuccessApi, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { TipoCambioService } from '@tipo-cambio/data-access/tipo-cambio.service';
import { TipoCambioManagerService } from '@tipo-cambio/data-access/tipo-cambio-manager.service';
import { TipoCambioListResponse } from '@tipo-cambio/models/tipo-cambio-response.model';
import { ItemGenerico } from 'shared-tsi';

@Component({
  selector: 'app-md-register-tipo-cambio',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent],
  templateUrl: './md-register-tipo-cambio.component.html'
})

export class MdRegisterTipoCambioComponent {

  private tipoCambioService = inject(TipoCambioService)
  private tipoCambioManagerService = inject(TipoCambioManagerService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly recursos = inject(RecursosService)
  private readonly sesion = inject(SesionService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  item = signal<TipoCambioListResponse>({})
  haveItem = computed(() => Object.keys(this.item()).length > 0)

  isUpdate = computed(() => this.haveItem())

  title = computed(() => `${this.isUpdate() ? 'Modificar' : 'Nuevo'} tipo de cambio`)

  padding = 'pb-2'
  wlabel = 140

  monedasList: ItemGenerico[] = [
    { codigo: 'EUR', descri: 'EUROS' },
    { codigo: 'USD', descri: 'DÓLARES' }
  ]

  sender = signal<TipoCambioListResponse>({
    fecha: this.recursos.getFechaActual(),
    moneda: 'USD',
    desmon: 'DÓLARES',
    hmoneda: 'PEN'
  })

  constructor() {
    effect(() => {
      if (this.haveItem()) {
        this.sender.set({ ...this.item() })
      }
    })
  }

  getTipoCambio() {
    this.tipoCambioManagerService.importarSunat(this.sender().fecha).subscribe({
      next: (res) => {
        this.sender.update(data => ({
          ...data,
          compra: res.compra,
          fecha: res.fecha,
          venta: res.venta,
          fventa: res.venta,
          fcompra: res.compra,
          hmoneda: 'PEN',
          moneda: 'USD'
        }))
      },
      error: () => { this.toast.warning('Advertencia', 'No se pudo obtener el tipo de cambio.') }
    })
  }

  save() {
    if (!this.isUpdate()) {
      const desmon = this.sender().moneda == 'EUR' ? 'EUROS' : 'DÓLARES'
      this.sender.update(data => ({ ...data, desmon: desmon, usuari: this.sesion.getCodUser() }))
    }
    const fetchApi = this.isUpdate() ? this.tipoCambioService.update(this.sender()) : this.tipoCambioService.save(this.sender())
    const message = this.isUpdate() ? 'modificó' : 'registró'
    fetchApi.subscribe({
      next: () => {
        handleSuccessApi(this.toast, () => null, `Se ${message} correctamente el tipo de cambio.`)
        this.activeModal.close(true)
      },
      error: (err) => { handleErrorsApi(err, this.alertErrorService) }
    })
  }
}