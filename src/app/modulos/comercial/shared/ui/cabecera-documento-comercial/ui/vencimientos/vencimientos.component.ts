import { Component, inject, input, model } from '@angular/core';
import { getDayName } from '@contabilidad/shared/utils/funciones';
import { ComprobanteOrigen, Letra } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { AlertService, ButtonComponent } from 'ng-components-tsi';
import { applyHandlers, formatDate } from 'shared-tsi';
import { recalcularFechas } from '../../../cabecera-documento-comercial/utils/vencimientos.utils';

@Component({
  selector: 'app-vencimientos',
  imports: [ButtonComponent,TableDetalleComponent],
  templateUrl: './vencimientos.component.html',
  styleUrl: './vencimientos.component.scss'
})
export class VencimientosComponent {
  private alertService = inject(AlertService)
  diasLetras = model<Letra[]>([]);
  comprobanteOrigen = input<ComprobanteOrigen>();
  tipdoc = input<number>();
  femisi = input<string>();
  fechaOrigen:string|null = null;
  
  tableHeader = [
    { caption: 'Dias', fieldname: 'dias',  tipo: 'input-number', width: 50, visible: true },
    { caption: 'Fecha', fieldname: 'fvenci', width: 50,tipo: 'input-date', visible: true },
    { caption: 'Día de Semana', fieldname: 'dia', width: 170, tipo: 'input', visible: true },
    { caption: 'Importe', fieldname: 'importe', tipo: 'input-decimal', pipe: '1.2-2', width: 200, visible: true }
  ];

  ngOnInit(): void {
    this._buildConfigDetalle();
    this._addIndentifierToDetalle();
  }
  private _addIndentifierToDetalle(){
    this.diasLetras.update(current => {
      return current.map((item, index) => ({
        ...item,
        identifier: index,
        disabledfvenci: true,
        disableddia: true
      }));
    });
  }

  private _buildConfigDetalle(){
    const columnHandlers : Record<string, Partial<any>> = {
        dias: { blur: this._onBlurDias.bind(this) },
        importe: { blur: this._onBlurImporte.bind(this)}
    }
    applyHandlers(this.tableHeader, columnHandlers)
  }

  private _onBlurImporte(row: any){
    this.diasLetras.update(current => {
      return current.map(item => {
        if(item.identifier === row.identifier){
          return {
            ...item,
            importe: row.importe
          }
        }
        return item;
      });
    });
  }
  private _onBlurDias(row: any){
    if(!row.dias) return;
    if(
      this.tipdoc() == 7 &&
      !this.comprobanteOrigen()?.femisi
    ) {
      this.alertService.showWarningAlert('Ingrese fecha de emisión en comprobante origen.')
      row.dias = '';
      return;
    }
     this.fechaOrigen = 
      this.tipdoc() == 7 
      ? this.comprobanteOrigen()?.femisi!
      : this.femisi()!;
    
    this.diasLetras.update( current =>
      recalcularFechas(current, this.fechaOrigen)
    );
  }

  addLetra(){
    this.diasLetras.update(current => [
      ...current,
      { dias: null, fvenci: '', dia: '', importe: '', disabledfvenci: true, disableddia: true, identifier: current.length }
    ]);
  }
  deleteLetra(index: number){
     this.diasLetras.update(current => {
        // Elimina el elemento
        const filtered = current.filter((_, i) => i !== index);
        // Recalcula fechas
        const recalculated = recalcularFechas(filtered, this.fechaOrigen!);
        // Reasigna identificadores
        return recalculated.map((item, idx) => ({
          ...item,
          identifier: idx
        }));
      });
  }
}
