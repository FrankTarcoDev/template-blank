import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { MdBuscarComisionesComponent } from '@comercial/comisiones/comisiones-shared/features/md-buscar-comisiones/md-buscar-comisiones.component';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SesionService } from 'core-tsi';
import { ButtonComponent, configModal, InputComponent } from 'ng-components-tsi';
import { ImpresionesComercialService } from '@comercial/shared/data-access/impresiones-comercial.service';
import { REPORTE } from '../utils/constantes';

@Component({
  selector: 'app-resumido-detallado',
  imports: [InputComponent,ButtonComponent],
  templateUrl: './resumido-detallado.component.html',
  styleUrl: './resumido-detallado.component.scss'
})
export class ResumidoDetalladoComponent {
   
  private readonly sesion = inject(SesionService)
  private readonly modalService = inject(NgbModal)
  private readonly router = inject(Router)
  private readonly impresionesService = inject(ImpresionesComercialService)
  tipo = input<string>('')
  estado = signal<string>('')
  wlabel = 70
  sender = signal({
    estado: '',
    fdesde: null,
    fhasta: null,
    id_periodo : null
  })
  isResumido = computed(() => this.tipo() == REPORTE.RESUMIDO)
  openBusquedaComisiones() {
      const _modal = this.modalService.open(MdBuscarComisionesComponent, configModal('md'))
      _modal.result.then((result) => {
        this.sender.update(data => ({ ...data, fdesde: result.finicio, fhasta: result.ffin, estado: result.situac == 'S' ? 'Activo' : 'Inactivo', id_periodo: result.id_periodo }))
      }).catch(() => { })
  }
  imprimir(){
    this.impresionesService.printComisionesPDF(this.sender().id_periodo, this.isResumido());
  }
}
