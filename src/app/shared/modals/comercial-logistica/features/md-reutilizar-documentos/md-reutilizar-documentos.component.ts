import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { AlertErrorService, ButtonComponent, DobleInputComponent, handleErrorsApi, InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { ReutilizarDocumentoService } from './data-access/reutilizar-documento.service';
import { DecimalPipe } from '@angular/common';
import { keyComercial } from '@comercial/shared/utils/constantes';
import { keyDocumento } from '@shared/modulos/comercial-logistica/utils/constantes';

@Component({
  selector: 'app-md-reutilizar-documentos',
  imports: [MdGenericoComponent, InputComponent, ButtonComponent, DobleInputComponent, DecimalPipe],
  templateUrl: './md-reutilizar-documentos.component.html'
})

export class MdReutilizarDocumentosComponent {

  private reutilizarService = inject(ReutilizarDocumentoService)

  private readonly alertErrorService = inject(AlertErrorService)
  private readonly modalService = inject(NgbActiveModal)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)

  title = computed(() => this.isRecotizar ? 'Recotizar' : 'Reutilizar')

  monedaList = this.sesion.getMonedas()

  tipdoc: keyDocumento = keyComercial.COTIZACION
  serie = signal<string>('')
  numero = signal<string>('')

  femisiref: string = ''
  tipcamref: string = ''
  monedaref: string = ''

  data = signal<any>({} as any)
  isData = signal<boolean>(false)

  isRecotizar: boolean = false
  incMateriales: boolean = false

  disabledSearch = computed(() => { return !this.serie() || !this.numero() })
  disabledContinuar = signal<boolean>(true)

  getData() {
    this.reutilizarService.getData(this.tipdoc, this.serie()?.trim(), this.numero()).subscribe({
      next: (res) => {
        this.data.set(res)
        this.isData.set(true)
        this.disabledContinuar.set(false)
      },
      error: () => {
        this.toast.warning('Advertencia', 'No se encontraron resultados.')
        this.isData.set(false)
      }
    })
  }

  reuse() {
    this.reutilizarService.getTotalData(this.tipdoc, this.serie()?.trim(), this.numero(), this.monedaref, this.tipcamref, this.femisiref, this.incMateriales).subscribe({
      next: (res) => { this.modalService.close(res) },
      error: (err) => handleErrorsApi(err, this.alertErrorService)
    })
  }
}