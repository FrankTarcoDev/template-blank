import { Component, inject, OnInit, output, signal } from '@angular/core';
import { InputComponent, ToastService, MdGenericoComponent, validaPeriodo } from 'ng-components-tsi';
import { RecursosService } from '@shared/data-access/recursos.service';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-md-nuevo-periodo',
  imports: [InputComponent, MdGenericoComponent],
  template: `
  
  <app-md-generico [title]="title" (continuar)="save()" >
    <ng-template #body>
      <span class="fs-6 fw-7"><i class="fa-solid fa-plus fs-6 px-2 py-2 me-1 rounded-2 shadow-sm btn-light"></i> {{usecase ?? ''}}
        {{descri() ?? ''}}</span>

        <div class="row mt-3 px-1">
            <div class="col-md-8">
                <app-input label="Periodo" [wlabel]="100" [(value)]="periodo" [isRequired]="true" />
            </div>
        </div>
    </ng-template>
  </app-md-generico>

  `,
  styles: ``
})
export class MdSelectPeriodoComponent implements OnInit{
  
  private readonly recursos = inject(RecursosService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)
  title = 'Nuevo periodo contable'
  usecase = 'Sistema'

  periodo: number
  descri = signal<string>('')

  ngOnInit(): void {
    if(!this.periodo) this.periodo = this.recursos.getPeriodoActual()
  }
  
  save() {
    if(!validaPeriodo(this.toast, this.periodo)) return
    this.modalService.close(this.periodo)
  }

}
