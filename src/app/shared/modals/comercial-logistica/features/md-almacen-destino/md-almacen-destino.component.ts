import { Component, computed, effect, inject, output, signal } from '@angular/core';
import { SesionService } from 'core-tsi';
import { DobleInputComponent, MdGenericoComponent } from 'ng-components-tsi';

@Component({
  selector: 'app-md-almacen-destino',
  imports: [MdGenericoComponent, DobleInputComponent],
  template: `
  <app-md-generico title="Almacén destino" type="1" (continuar)="onContinuar()">
    <ng-template #body>
        <div class="row mb-1">
            <app-doble-input label="Tipo de inventario" [tipoInput2]="2" [wlabel]="wlabel" [(value)]="tipinv" [lista]="inventariosList()"
                [withTodos]="false" keyCodigo="tipinv" keyDescri="dtipinv" />
        </div>
        <div class="row">
            <app-doble-input label="Almacén" [tipoInput2]="2" [wlabel]="wlabel" [(value)]="codalm" [lista]="almacenesList()" [withTodos]="false"
                keyCodigo="codalm" keyDescri="descri" />
        </div>
    </ng-template>
  </app-md-generico>
  `
})

export class MdAlmacenDestinoComponent {

  private readonly sesion = inject(SesionService)

  wlabel = 120

  tipinv = signal<number | null>(1)
  codalm = signal<number | null>(null)

  inventariosList = computed(() => this.sesion.getInventarios() || [])
  almacenesList = computed(() => (this.sesion.getAlmacenes() || []).filter(item => item.tipinv == this.tipinv() && item.activo))

  emitClose = output<any>()

  constructor() {
    effect(() => {
      this.tipinv()
      this.codalm.set(null)
    })
  }

  onContinuar() {
    const almacen = this.almacenesList().find(item => item.codalm == this.codalm())
    this.emitClose.emit({ codalm: this.codalm(), descri: almacen?.descri ?? '' })
  }
}
