import { Component, inject, input, model, output } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { cleanNumber } from 'shared-tsi';
import { NgbModal, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { CalcularTotales } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { MdAsignarRedondeoComponent } from '@shared/modals/comercial-logistica/features/md-asignar-redondeo/md-asignar-redondeo.component';
import { configModal } from 'ng-components-tsi';

@Component({
  selector: 'app-montos-calcular-comercial-logistica',
  imports: [DecimalPipe, NgbTooltip],
  templateUrl: './montos-calcular-comercial-logistica.component.html',
  styleUrl: './montos-calcular-comercial-logistica.component.scss'
})

export class MontosCalcularComercialLogisticaComponent {
   private readonly modalService = inject(NgbModal)
  data = input<CalcularTotales[]>([])
  sizeFont = input<number>()
  simbolo = model<string>('S/.')
  cleanNumber = cleanNumber
  redondeoChange = output<number>();


  onClickRedondeo(item: CalcularTotales) {
    const _modal = this.modalService.open(MdAsignarRedondeoComponent,configModal('xs'))
    _modal.componentInstance.importe.set(item.value ?? 0)
    _modal.result.then((result: number) => {
      this.redondeoChange.emit(result);
    }).catch(() => {});
  }
}
