import { Component, effect, inject, signal } from '@angular/core';
import { DocumentosPendientesService } from '../../data-access/documentos-pendientes.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, DobleInputComponent, InputComponent, MdGenericoComponent, showError, ToastService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';
import { DocumentosPendientesResponse } from '../../models/documentos-pendientes-response';
import { addDays } from '@contabilidad/shared/utils/funciones';

@Component({
  selector: 'app-md-gestion-cobranza',
  imports: [MdGenericoComponent, InputComponent, DobleInputComponent],
  templateUrl: './md-gestion-cobranza.component.html',
  styles: ``
})
export class MdGestionCobranzaComponent {

  private documentosPendientesService = inject(DocumentosPendientesService)
  private sesionService = inject(SesionService)
  private toast = inject(ToastService)
  private modalService = inject(NgbActiveModal)
  private alertErrorService = inject(AlertErrorService)

  title = 'Gestión de cobranza'
  padding = 'pb-2'
  wlabel = 160

  documento = signal<DocumentosPendientesResponse>({} as DocumentosPendientesResponse)
  condicionesPagosList: any[]

  sender = {
    fvenci: null,
    fentreg: null,
    femisi: null,
    numint: null,
    comentario: '',
    diaven: null
  }

  constructor() {
    effect(() => {
      const doc = this.documento()
      const pagos = this.sesionService.getSession().cPagos
      this.condicionesPagosList = doc.concpag ? pagos.filter(p => p.codpag == doc.concpag) : []
      this.sender = {
        ...this.sender,
        fvenci: doc.fvenci,
        fentreg: doc.frecep,
        femisi: doc.femisi,
        numint: doc.numint,
        diaven: this.condicionesPagosList?.[0]?.diaven ?? null
      }
    })
  }
  private _validations(){
    if(!this.sender.fvenci){
      return showError(this.toast, 'La fecha de vencimiento es obligatoria')
    }
    if(!this.sender.fentreg){
      return showError(this.toast, 'La fecha de entrega es obligatoria')
    }
    if(this.sender.femisi > this.sender.fentreg){
      return showError(this.toast, 'La fecha de emisión no puede ser mayor a la fecha de recepción')
    }
    if(!this.sender.comentario){
      return showError(this.toast, 'El comentario es obligatorio')
    }
    return true

  }

  actualizar() {
    if(!this._validations()) return
    this.documentosPendientesService.updateCtaCtes(this.sender).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se actualizó correctamente.')
        this.modalService.close()
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error)
      }
    })
  }
  onBlurFechaRecepcion(){
    const condicionPago = this.condicionesPagosList?.[0];
    if(condicionPago && condicionPago.diaven && condicionPago.diaven > 0){
      const diaven = condicionPago.diaven
      this.sender.fvenci = addDays(this.sender.fentreg, diaven)
      this.toast.success('Éxito', 'Se actualizó correctamente la fecha de vencimiento.')
    }
  }
}
