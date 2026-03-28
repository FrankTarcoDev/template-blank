import { Component, computed, inject, Input, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { SesionService } from 'core-tsi';
import { AlertaComponent, InputComponent, MdGenericoComponent } from 'ng-components-tsi';
import { getValueOfList } from 'shared-tsi';

@Component({
  selector: 'app-md-cambio-masivo-precio',
  imports: [MdGenericoComponent,InputComponent,AlertaComponent],
  templateUrl: './md-cambio-masivo-precio.component.html'
})
export class MdCambioMasivoPrecioComponent {
  sesionService = inject(SesionService)
  modalService = inject(NgbActiveModal)

  title = 'Actualización masiva de precios y descuentos'
  itemDetalle = signal<DetalleDocumentosCab | null>(null)
  idForm = signal<string>('')
  inventario =  computed(()=> {
    const seleccionado = getValueOfList(this.sesionService.getInventarios(), this.itemDetalle()?.tipinv ?? '', 'tipinv')
    return `${seleccionado?.tipinv ?? ''} - ${seleccionado?.dtipinv ?? ''}`
  })
  articulo = computed(() => {
    return `${this.itemDetalle()?.codart ?? ''} - ${this.itemDetalle()?.desart ?? ''}`
  })
  data = computed(()=> ({...this.itemDetalle()}))
  form = computed(() =>  this.sesionService.getGrilla(this.idForm()) )

  descuentosConfig = [
  { key: 'pordes1', label: 'Descuento 1', visible: true },
  { key: 'pordes2', label: 'Descuento 2', visible: true },
  { key: 'pordes3', label: 'Descuento 3', visible: true },
  { key: 'pordes4', label: 'Descuento 4', visible: true } 
  ];

  textAlerta = `Se aplicarán los cambios a todos los ítems con el mismo artículo y tipo de inventario seleccionado.`

  ngOnInit(){
    this._filterDescuentosVisible();
  }

  private _filterDescuentosVisible() {
    this.form().forEach((col) => {
      const descuento = this.descuentosConfig.find(d => d.key == col.fieldname);
      if (descuento) {
        descuento.visible = col.visible;
      }
    });
  }

  continuar(){
    this.modalService.close(this.data());
  }

}
