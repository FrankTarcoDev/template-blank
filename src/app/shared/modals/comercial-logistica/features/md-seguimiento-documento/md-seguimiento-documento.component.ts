import { Component, inject, signal } from '@angular/core';
import { DetalleDocumentoService } from '@shared/data-access/detalle-documento/detalle-documento.service';
import { RecursosService } from '@shared/data-access/recursos.service';
import { DocumentoResponse } from '@shared/models/detalle-documento/documento-response.model';
import { AutocompleteV2Component, CheckBoxComponent, DobleInputComponent, InputComponent, InputRadioComponent, MdGenericoComponent, NavTabsComponent, TabItemComponent, ToastService } from 'ng-components-tsi';
import { SeguimientoDocumentoService } from './data-access/seguimiento-documento.service';
import { catchError, combineLatest, of } from 'rxjs';
import { NgTemplateOutlet } from '@angular/common';
import { HELPCODE_TYPE, TIPO_DATO } from './utils/constants';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { DocumentoCabXml } from './models/documento-cab-xml.model';
import { Helpcodetype } from './models/helpcode.model';

@Component({
  selector: 'app-md-seguimiento-documento',
  imports: [MdGenericoComponent,InputComponent,DobleInputComponent,InputRadioComponent,NavTabsComponent,TabItemComponent,CheckBoxComponent,NgTemplateOutlet,AutocompleteV2Component,DobleInputBuscarComponent],
  templateUrl: './md-seguimiento-documento.component.html',
  styleUrl: './md-seguimiento-documento.component.scss'
})
export class MdSeguimientoDocumentoComponent {
  private detalleDocumentoService = inject(DetalleDocumentoService)
  private seguimientoDocumentoService = inject(SeguimientoDocumentoService)
  private recursos = inject(RecursosService)
  private toastService = inject(ToastService)
  numint = signal<number>(null)
  tipoEstructura = signal<number>(null)
  documento = signal<DocumentoResponse>({} as DocumentoResponse)
  tipoDocumento = signal<number>(null)
  tdocumentos = signal<any[]>([])
  situaciones = [
    { situac: "A", situacDesc: "Emitida" },
    { situac: "J", situacDesc: "Anulada" },
    { situac: "I", situacDesc: "Cerrada" },
    { situac: "L", situacDesc: "Liquidada" }
  ]
  tipoIGVList = [
    { codigo: 'S', descri: 'Sí', id: 'si' },
    { codigo: 'N', descri: 'No', id: 'no' }
  ]
  tipoVentaList = [
    { codigo: 1, descri: 'Nacional', id: 'nacional' },
    { codigo: 2, descri: 'Exportación', id: 'exportacion' }
  ]
  tipoVenta2List = [
    { codigo: 'I', descri: 'Ingreso', id: 'ingreso' },
    { codigo: 'S', descri: 'Salida', id: 'salida' }
  ]
  TIPO_DATO = TIPO_DATO
  estructura = signal<any>(null)
  dataSeguimiento = signal<any>(null)

  hasEstructuraConfigurada = signal<boolean>(false);
  cdsxml = signal<any>(null);
  HELPCODE_TYPE = HELPCODE_TYPE
  ngOnInit() {
    this.obtenerDocumento()
    this.obtenerTipoDocumentos()
    this.obtenerUsuarios()
    this.obtenerSeguimientoDocumento()
  }

  obtenerDocumento() {
    this.detalleDocumentoService.getDocumentoByNumint(this.numint()).subscribe({
      next: (res: any) => {
        this.documento.set(res)
        this.tipoDocumento.set(this.documento().tipdoc)
      },
      error: (err) => { }
    })
  }
  obtenerTipoDocumentos() {
    this.recursos.getTipoDocumentoForService('', '').subscribe({
      next: (res) => {
        this.tdocumentos.set(res)
      },
      error: (err) => {
        this.tdocumentos.set([])
      }
    })
  }
  obtenerUsuarios() {
    this.recursos.getUsuarios('', '').subscribe({
      next: (res) => {
        res.forEach(u => {
          if (u.coduser == this.documento().usuari) {
            this.documento().descusuario = u.nombres
          }
        })
      },
      error: (err) => { }
    })
  }
  obtenerSeguimientoDocumento(){
    combineLatest([
      this.seguimientoDocumentoService.findEstructuraBase(this.tipoEstructura()),
      this.seguimientoDocumentoService.findByTipo(this.numint(), this.tipoEstructura()).pipe(catchError(() => of(null)))
    ]).subscribe({
      next: ([estructura, seguimiento]) => {
        this.estructura.set(estructura)
        const dataSeguimiento = seguimiento?.object ? JSON.parse(seguimiento.object.xml) : null;
        if(dataSeguimiento){
          this.dataSeguimiento.set(dataSeguimiento)
        }
        this._procesarEstructuraSeguimiento();
      },
      error: () => {
        this.toastService.warning('', 'No tiene estructura de seguimiento configurada.');
      }
    });
  }
  private _procesarEstructuraSeguimiento(){
    const { cdsxml } = this.estructura();
    if(!cdsxml){
      this.toastService.warning('', 'No tiene estructura de seguimiento configurada.');
      return;
    }
    this.hasEstructuraConfigurada.set(true);
    this.cdsxml.set(JSON.parse(cdsxml));
    if(this.conceptos.length == 0){
      this.toastService.warning('', 'No tiene conceptos configurados.');
      return;
    }
    const toNumber = (value: any): number => {
      const num = parseInt(value);
      return Number.isNaN(num) ? 0 : num;
    };

    this.conceptos.forEach(concepto => {
      const rows = concepto?.cds_fields?.datapacket?.rowdata?.row;
      if (Array.isArray(rows)) {
        concepto.cds_fields.datapacket.rowdata.row.forEach(row => {
          if(row?.datatype == 1){
            row.datasize = this.parseNumber(row.datasize);
          }
        });
        concepto.cds_fields.datapacket.rowdata.row.sort(
          (a: any, b: any) => toNumber(a.order) - toNumber(b.order)
        );
      }
    });
    this.conceptos.sort((a: any, b: any) => toNumber(a.order) - toNumber(b.order));
    if(this.dataSeguimiento()){
        this._asignarValoresACampos();
    }
  }
  set conceptos(value:any[]) {
    this.cdsxml().datapacket.rowdata.row = value;
  }
  get conceptos() {
  return this.cdsxml().datapacket.rowdata.row;
  }
  obtenerCampos(indiceCampo: number) {
    return this.cdsxml().datapacket.rowdata.row[indiceCampo].cds_fields.datapacket.rowdata.row;
  }
  dividirCampos(total: number): number {
    return Math.ceil(total / 2);
  }
  parseNumber(value: any): number {
    const parsed = parseInt(value, 10);
    return isNaN(parsed) ? 100 : parsed;
  }
  private _asignarValoresACampos(){
    this.dataSeguimiento().estructura.concepto.forEach((concepto,indexConcepto) => {
      const campos = concepto.lista.item;
      if(this.conceptos.length <= indexConcepto) return;
      this.obtenerCampos(indexConcepto).forEach((campo,indexCampo) => {
        campo.value = this._tieneFormatoFecha(campos[indexCampo]?.value ?? '') ? this._formatToInputDate(campos[indexCampo].value) : campos[indexCampo]?.value ?? '';
        campo.disabledHelpCode = !!campo.value
      })
    });
  }

  private _formatToInputDate(fecha: string): string {
     const [dd, mm, yyyy] = fecha.split("/");
     return `${yyyy}-${mm}-${dd}`;
  }
  private _tieneFormatoFecha(valor:string){
    if(!valor) return false;
    const regex = /^(\d{2})\/(\d{2})\/(\d{4})$/;
    return regex.test(valor);
  }
  toSimpleAutocompleteList(strings: string[]): { value: string }[] {
    return strings.map(str => ({ value: str }));
  }
  private get _objDocumentoCabXml(): DocumentoCabXml{
    return {
      tipo: this.tipoEstructura(),
      numint: this.documento().numint,
      xml: JSON.stringify(this._mapToXml)
    }
  }
  private get _mapToXml(){
    return {
      estructura: {
        concepto: this.conceptos.map((concepto,index) => {
                  return {
                        '@id':concepto.id,
                        nombre:concepto.caption,
                        lista: {
                          item: this.obtenerCampos(index).map((campo) => {
                                  return {
                                    '@id': campo.name,
                                    nombre: campo.caption,
                                    value: campo?.value ?? ''
                                  }
                                })
                        }
                      };
                  })
      }
    }
  }
  onContinue():void{
    if(!this.hasEstructuraConfigurada()){
      return;
    }
    if(this.dataSeguimiento()){
      this.actualizar();
    } else {
      this.guardar();
    }
  }
  guardar():void{ 
    this.seguimientoDocumentoService.save(this._objDocumentoCabXml).subscribe({
      next: (resp) => {
        if(resp.status == 1){
          this.dataSeguimiento.set(JSON.parse(resp.object.xml));
          this.toastService.success('', 'Se guardó correctamente');
          return;
        }
        this.toastService.warning('', resp.message);
      },
      error: (err) => {
        this.toastService.warning('', err.error);
      }
    })
  }
  actualizar():void{
    this.seguimientoDocumentoService.update(this._objDocumentoCabXml).subscribe({
      next: () => {
        this.toastService.success('', 'Se actualizó correctamente');
      },
      error: (err) => {
        this.toastService.warning('', err.error);
      }
    })
  }
  getHelpcodeType(helpcode: number | string): Helpcodetype {
    const code = parseInt(helpcode as string, 10);
    return HELPCODE_TYPE[code] as Helpcodetype;
  }
}
