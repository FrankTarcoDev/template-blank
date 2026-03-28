import { Component, inject } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, ButtonComponent, handleErrorsApi, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { validarVacioAndNull } from 'shared-tsi';
import { ClienteManagerService } from 'modulos/archivos/cliente-proveedor-shared/data-access/cliente-manager.service';

@Component({
  selector: 'app-md-importa-cliente-sunat',
  imports: [MdGenericoComponent, ButtonComponent, InputComponent],
  template: `
  <app-md-generico [title]="title[type]" type="5">
    <ng-template #body>
        <div>
            <div class="col-12 col-lg-8 pb-3">
              <app-input [label]="label[type]" [wlabel]="100" type="number-integer" [(value)]="documento" [maxLength]="maxLen[type]" />
            </div>
            <div class="d-flex flex-column align-items-sm-center flex-sm-row justify-content-around">
                <app-button [inputButton]="true" color="plomo" icon="descargar" texto="Importar" (accion)="onImportar()" class="pb-1 pb-sm-0" />
                <app-button [inputButton]="true" color="amarillo" icon="cancelar" texto="Cancelar" (accion)="onCancelar()"/>
            </div>
        </div>
    </ng-template>
</app-md-generico>
  `
})

export class MdImportaClienteSunatComponent {

  private clienteManagerService = inject(ClienteManagerService)

  private readonly activeModal = inject(NgbActiveModal)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  type: 'sunat' | 'dni' = 'sunat'
  documento: string = ''

  title = {
    sunat: 'Importar de SUNAT',
    dni: 'Importar DNI'
  }

  label = {
    sunat: 'R.U.C.',
    dni: 'D.N.I.'
  }

  maxLen = {
    sunat: 11,
    dni: 8
  }

  onImportar() {
    const max = this.maxLen[this.type]
    const campo = this.label[this.type]

    if (!validarVacioAndNull(this.documento)) {
      this.toast.error('Error', `El ${campo} es obligatorio.`)
      return
    }

    if (this.documento.length < max) {
      this.toast.error('Error', `El ${campo} debe tener ${max} digitos.`)
      return
    }

    const mapApi = {
      'sunat': () => this.clienteManagerService.importRUCSunat(this.documento),
      'dni': () => this.clienteManagerService.importDNISunat(this.documento)
    }

    mapApi[this.type]().subscribe({
      next: (res) => {
        this.activeModal.close(res)
      },
      error: (err) => {
        if (err.status >= 500) {
          handleErrorsApi('Servicio no disponible', this.alertErrorService)
          return
        }
        handleErrorsApi(err.error, this.alertErrorService)
      }
    })
  }

  onCancelar() {
    this.activeModal.dismiss()
  }
}
