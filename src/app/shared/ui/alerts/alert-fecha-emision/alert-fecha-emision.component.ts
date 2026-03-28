import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { fadeInOut } from '../../../../directivas/animaciones/fade-animation';
import { InputComponent, MdGenericoComponent, ToastService } from 'ng-components-tsi';
import { TipoCambioAutomaticoService } from '@archivos/tipo-cambio/data-access/tipo-cambio-automatico.service';
import { RecursosService } from '@shared/data-access/recursos.service';

@Component({
  selector: 'app-alert-fecha-emision',
  imports: [MdGenericoComponent, CommonModule, FormsModule, InputComponent],
  templateUrl: './alert-fecha-emision.component.html',
  animations: [fadeInOut],
})

export class AlertFechaEmisionComponent {

  private tipoCambioAutomaticoService = inject(TipoCambioAutomaticoService)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)

  fecha = signal<string>(this.recursos.getFechaActual())

  dataSender = signal<any>({
    tipcam: 0.0
  })

  ngOnInit(){
    this.getTipoCambio()
  }

  getTipoCambio() {
    this.tipoCambioAutomaticoService.obtenerTipoCambio(this.fecha(), this.dataSender)
  }

  onContinuar() {
    if (!this.fecha()) {
      this.toast.warning('Advertencia', 'Debe ingresar una fecha.')
      return
    }
    if (this.dataSender().tipcam == 0.00) {
      this.toast.warning('Advertencia', 'No existe tipo de cambio para la fecha seleccionada.')
      return
    }
    this.activeModal.close(this.fecha())
  }
}
