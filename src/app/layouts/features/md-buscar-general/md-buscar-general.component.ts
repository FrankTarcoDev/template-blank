import { CommonModule } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NavTabsComponent, TabItemComponent, MdGenericoComponent, InputComponent, handleErrorsApi, AlertErrorService, ToastService, ButtonComponent } from 'ng-components-tsi';
import { DetalleDocumentoService } from '@shared/data-access/detalle-documento/detalle-documento.service';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';

@Component({
  selector: 'app-md-buscar-general',
  imports: [CommonModule, FormsModule, MdGenericoComponent, ButtonComponent, InputComponent, NavTabsComponent, TabItemComponent],
  templateUrl: './md-buscar-general.component.html',
})

export class MdBuscarGeneralComponent {

  private readonly detalleDocumentoService = inject(DetalleDocumentoService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toastService = inject(ToastService)

  wlabel = 120

  numint = signal<number>(null)
  serie = signal<string>(null)
  numero = signal<number>(null)

  activeTab = signal<number>(1)
  dataTab = {
    numint: { title: 'Número interno', active: 1 },
    serienumero: { title: 'Serie y número', active: 2 }
  }

  disabledBuscar = computed(() => {
    if (this.activeTab() == 1) return !this.numint()
    return !this.serie() || !this.numero()
  })

  openDetalleDocumento() {
    const open = (numint: number) => this.modalsComercialLogisticaService.openDetalleDocumento(numint)
    if (this.activeTab() == 1) {
      if (!this.numint) {
        this.toastService.warning('Advertencia', 'El campo número interno es obligatorio.')
        return
      }
      open(this.numint())
      return
    }
    if (this.activeTab() == 2) {
      if (!this.serie() || !this.numero()) {
        this.toastService.warning('Advertencia', 'Los campos serie y número son obligatorios.')
        return
      }
      this.detalleDocumentoService.getDocumentoBySerieNumero(this.serie(), this.numero())
        .subscribe({
          next: (res) => {
            if (!res?.length) {
              this.toastService.warning('Advertencia', 'No hay resultados con los filtros seleccionados.')
              return
            }
            if (res?.length > 1) {
              this.modalsComercialLogisticaService.openBusquedaDocumentos(res, (numint: number) => open(numint))
              return
            }
            open(res[0].numint)
          },
          error: (err) => handleErrorsApi(err.error, this.alertErrorService)
        })
    }
  }
}