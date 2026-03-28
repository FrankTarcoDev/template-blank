import { Component, computed, input, model } from '@angular/core';
import { ComprobanteOrigen, Letra } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { DocumentosTipo } from 'core-tsi';
import { applyHandlers} from 'shared-tsi';
import { recalcularFechas } from '../../../cabecera-documento-comercial/utils/vencimientos.utils';

@Component({
  selector: 'app-comprobante-origen',
  imports: [TableDetalleComponent],
  templateUrl: './comprobante-origen.component.html',
  styleUrl: './comprobante-origen.component.scss'
})
export class ComprobanteOrigenComponent {
  comprobanteOrigen = model<ComprobanteOrigen>({
    tipdoc: null,
    series: '',
    numdoc: null,
    femisi: '',
    porigv: null,
    tipcam: null
  });
  tipcam = model<number | string>(null);
  diasLetras = model<Letra[]>([]);
  comprobantesList = input<DocumentosTipo[]>([]);


  detalleComprobanteOrigen = computed(() => {
    return [
      {
        tipdoc: this.comprobanteOrigen()?.tipdoc || '',
        series: this.comprobanteOrigen()?.series || '',
        numdoc: this.comprobanteOrigen()?.numdoc || '',
        femisi: this.comprobanteOrigen()?.femisi || '',
        porigv: this.comprobanteOrigen()?.porigv || '',
        tipcam: this.comprobanteOrigen()?.tipcam || ''
      }
    ]
  });

  tableHeader = [
    { caption: 'Documento', fieldname: 'tipdoc',  tipo: 'input-select', keyCodigo: 'tipdoc', keyDescri: 'descri', width: 50, visible: true },
    { caption: 'Serie', fieldname: 'series', width: 50,tipo: 'input', visible: true },
    { caption: 'Numero', fieldname: 'numdoc', width: 170, tipo: 'input', visible: true },
    { caption: 'F. Emisión', fieldname: 'femisi', tipo: 'input-date', width: 200, visible: true },
    { caption: 'IGV %', fieldname: 'porigv', width: 50, tipo: 'input-number', visible: true },
    { caption: 'T. Cambio', fieldname: 'tipcam', width: 50, tipo: 'input-number', visible: true }
  ]

  ngOnInit(): void {
    this._buildConfigDetalle();
  }
  private _buildConfigDetalle(){
    const columnHandlers : Record<string, Partial<any>> = {
      tipdoc: { change: this._onBlurComprobanteOrigen.bind(this) , lista : this.comprobantesList()},
      series: { blur: this._onBlurComprobanteOrigen.bind(this) },
      numdoc: { blur: this._onBlurComprobanteOrigen.bind(this) },
      femisi: { blur: this._onBlurFechaEmision.bind(this) },
      porigv: { blur: this._onBlurComprobanteOrigen.bind(this) },
      tipcam: { blur: this._onBlurTipcam.bind(this)}
    }
    applyHandlers(this.tableHeader, columnHandlers)
  }
  private _onBlurComprobanteOrigen(row: any){
    this.comprobanteOrigen.set(row);
  }
  private _onBlurFechaEmision(row: any){
    this._onBlurComprobanteOrigen(row);
    if(!row.femisi || !this.diasLetras() || this.diasLetras().length == 0) return;
    const primera = this.diasLetras()[0]; 
    if(
      primera.dias == null ||
      primera.dias == null ||
      !primera.fvenci ||
      primera.importe == null
    ){
      return;
    }

    this.diasLetras.update(lista =>
      recalcularFechas(lista, row.femisi)
    );
  }
  private _onBlurTipcam(row: any){
    if(row.tipcam){
      this.tipcam.set(row.tipcam);
    }
    this._onBlurComprobanteOrigen(row);
  }

}
