import { Component, computed, inject, linkedSignal, signal } from '@angular/core';
import { ButtonComponent, InputComponent, MdGenericoComponent, TableUltimateComponent, ToastService } from 'ng-components-tsi';
import { datatableDetalle, datatableDetalleRelacion } from './utils/datatable';
import { SesionService } from 'core-tsi';
import { applyHandlers, FORMULARIOS } from 'shared-tsi';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { TableDetalleComponent } from '@shared/ui/tables/table-detalle/table-detalle.component';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { mockDetalleRelacion } from './utils/mockdata';
import { deleteDetalle, updateNumite, updateSaldo } from './utils/funciones';

@Component({
  selector: 'app-md-documento-relacionado',
  imports: [MdGenericoComponent, TableUltimateComponent, TableDetalleComponent, InputComponent, ButtonComponent],
  templateUrl: './md-documento-relacionado.component.html',
  animations: [fadeInOut]
})

export class MdDocumentoRelacionadoComponent {

  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  private readonly modalService = inject(NgbActiveModal)

  dataTableDetalle = datatableDetalle;
  dataTableDetalleRelacion = this.sesion.getGrilla(FORMULARIOS.modal_detalle_docRelacionado) || datatableDetalleRelacion;
  detalleOri = signal<DetalleDocumentosCab[]>([])
  detalleCabecera = linkedSignal(() => this.detalleOri().slice(0, -1).map(item => ({
    positi: item.positi,
    numint: item.numint,
    numite: item.numite,
    codalm: item.codalm,
    tipinv: item.tipinv,
    codart: item.codart,
    desart: item.desart,
    codadd01: item.codadd01,
    desadd01: '',
    codadd02: item.codadd02,
    desadd02: '',
    codund: item.codund,
    cantid: item.cantid,
    preuni: item.preuni,
    pendiente: item.cantid,
    totGuia: 0,
    diferencia: 0,
    preven: 0
  })))
  detalleRelacion = signal<any[]>([...mockDetalleRelacion()])
  almacenes = this.sesion.getAlmacenes()
  almacenDefecto = this.sesion.getAlmacenDefecto()
  deleteItems = signal<number[]>([])
  itemSelected = computed(() => this.deleteItems().length)

  ngOnInit(): void {
    this.buildConfigDetalleRelacion()
  }

  buildConfigDetalleRelacion() {
    const columnHandlers: Record<string, Partial<any>> = {
      numint: { tipo: 'input' },
      numite: { tipo: 'input', blur: this.onBlurNumite.bind(this) },
      swacti_final: { tipo: 'input-checkbox' },
      etiqueta: { tipo: 'input-etiqueta' },
      saldo: { tipo: 'input-number', blur: this.onBlurSaldo.bind(this) },
      fvenci: { tipo: 'fecha' },
      precioVenta: { tipo: 'decimal' },
      precioUnitario: { tipo: 'decimal' }
    }
    applyHandlers(this.dataTableDetalleRelacion, columnHandlers)
  }

  onSelectedRow(indice: number) {
    const rowSelected = this.detalleCabecera()[indice]
    this.detalleRelacion.update(list => {
      const updatedLast = {
        ...list.at(-1)!,
        numint: rowSelected.numint,
        numite: rowSelected.numite,
        codart: rowSelected.codart,
        codalm: rowSelected.codalm,
        tipinv: rowSelected.tipinv,
        disablednumint: false,
        disablednumite: false,
        disabledswacti_final: false,
        disabledsaldo: false,
        disabledEtiqueta: false
      }
      return [...list.slice(0, -1), updatedLast]
    })
  }

  onEditEtiqueta(event: any) {
    const { dataEtiqueta, rowData } = event;
    const dataSelected = this.detalleCabecera().find(item => item.numint == rowData.numint && item.numite == rowData.numite)
    const precioVenta = Number(dataSelected?.preuni) * Number(dataEtiqueta.SALDO)
    this.detalleRelacion.update(list => {
      return list.map(item => {
        if (item.positi == rowData.positi) {
          return {
            ...item,
            etiqueta: dataEtiqueta.ETIQUETA,
            codart: dataEtiqueta.CODART,
            desart: dataEtiqueta.DESART,
            descripcion: dataEtiqueta.DESART,
            tipinv: dataEtiqueta.TIPINV,
            codalm: dataEtiqueta.CODALM,
            codund: dataEtiqueta.CODUNI,
            und: dataEtiqueta.CODUNI,
            saldo: dataEtiqueta.SALDO,
            codadd01: dataEtiqueta.CODADD01,
            codadd02: dataEtiqueta.CODADD02,
            ubica: dataEtiqueta.UBICA,
            ancho: dataEtiqueta.ANCHO,
            lote: dataEtiqueta.LOTE,
            nrocarrete: dataEtiqueta.NROCARRETE,
            combina: dataEtiqueta.COMBINA,
            acabado: dataEtiqueta.ACABADO,
            cantid_ori: dataEtiqueta.CANTID_ORI,
            fvenci: dataEtiqueta.FVENCI,
            swacti_final: dataEtiqueta.CANTID_ORI == dataEtiqueta.SALDO ? true : false,
            swacti: dataEtiqueta.CANTID_ORI == dataEtiqueta.SALDO ? 1 : 0,
            precioUnitario: dataSelected.preuni,
            precioVenta: precioVenta
          }
        }
        return item
      })
    })
    this.detalleCabecera.update(list => {
      return list.map(item => {
        if (item.numint == rowData.numint && item.numite == rowData.numite) {
          const nuevoTotGuia = Number(item.totGuia) + Number(dataEtiqueta.SALDO)
          const nuevoPreven = Number(item.preven ?? 0) + Number(precioVenta ?? 0)
          return {
            ...item,
            totGuia: nuevoTotGuia,
            diferencia: nuevoTotGuia - Number(item.cantid),
            preven: nuevoPreven
          }
        }
        return item
      })
    })
    this.detalleRelacion.update(list => ([...list, this.nuevoRegistroDetalleRelacion]))
  }

  private get nuevoRegistroDetalleRelacion() {
    const detalleLast = this.detalleRelacion().at(-1);
    return {
      ...mockDetalleRelacion()[0],
      positi: detalleLast.positi + 1,
      numint: detalleLast.numint,
      numite: detalleLast.numite,
      tipinv: detalleLast.tipinv,
      codart: detalleLast.codart,
      codalm: detalleLast.codalm,
      disablednumint: false,
      disablednumite: false,
      disabledswacti_final: false,
      disabledsaldo: false,
      disabledEtiqueta: false
    }
  }

  onBlurNumite(row: any) { updateNumite(row, this.detalleRelacion, this.detalleCabecera, this.toast) }

  onBlurSaldo(row: any) { updateSaldo(row, this.detalleRelacion, this.detalleCabecera) }

  deleteDetalleRelacion() { deleteDetalle(this.deleteItems, this.detalleRelacion, this.detalleCabecera) }

  onAlmacenDefectoChange(codalm: number) {
    this.detalleRelacion.update(list => {
      const lastIndex = list.length - 1
      list[lastIndex].codalm = codalm
      return list
    })
  }

  onContinuar() {
    const detallesRelacionados = this.detalleRelacion().filter(item => item.desart).map(item => ({ ...item, canti: item.saldo, preven: item.precioUnitario }))
    this.modalService.close(detallesRelacionados)
  }
}
