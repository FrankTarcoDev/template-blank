import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, computed, ContentChild, inject, input, model, output, signal, TemplateRef, viewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DecimalDirective } from '../../../../directivas/inputs/decimal.directive';
import { DobleInputBuscarComponent } from "../../forms/inputs/doble-input-buscar/doble-input-buscar.component";
import { OnlyNumberDirective } from '../../../../directivas/inputs/only-number.directive';
import { NgbDropdownModule, NgbTooltip } from '@ng-bootstrap/ng-bootstrap';
import { AnimatedCheckboxDirective, ButtonComponent, CheckBoxComponent } from 'ng-components-tsi';
import { cleanNumber } from 'shared-tsi';
import { EtiquetaArticulo } from '@shared/modulos/comercial-logistica/models/documentos-cab-auxiliares.model';
import { mockItems } from '@shared/modulos/comercial-logistica/utils/mock-data';
import { FactoresListComercial } from '@shared/modulos/comercial-logistica/models/datasender';
import { SesionService } from 'core-tsi';
import { asignarFactoresComercial } from '@shared/modulos/comercial-logistica/helper/asignar-defecto-factores';
import { initFactores } from '@shared/modulos/comercial-logistica/helper/asignar-defectos';
import { generarItemDetalleOfInputEtiqueta } from '@shared/modulos/comercial-logistica/helper/genera-item-modal';

@Component({
  selector: 'app-table-detalle',
  imports: [FormsModule, CommonModule, DecimalDirective, OnlyNumberDirective, DobleInputBuscarComponent, NgbDropdownModule, ButtonComponent, NgbTooltip, CheckBoxComponent, AnimatedCheckboxDirective],
  templateUrl: './table-detalle.component.html',
  styleUrl: './table-detalle.component.scss'
})

export class TableDetalleComponent {
  private readonly decimalPipe = inject(DecimalPipe)
  private sesion = inject(SesionService)
  factores: FactoresListComercial = { ...initFactores }
  selectedRow = model<any>(null)
  identifier = input<string[]>([])
  altoContainer = input<number>()
  withFiltro = input<boolean>(false)
  busqueda = model<string>('')
  rows = model<any[]>([])
  columns = input<any[]>([])
  lastItemDisabled = input<boolean>(true)
  position = input<'block' | 'flex'>('flex')
  withCheckbox = input<boolean>(true)
  withEditItem = input<boolean>(false)

  colorHeader = input<'normal' | 'light'>('normal')

  @ContentChild('customActions', { static: false }) customActions!: TemplateRef<any>

  valueTemporal: any

  deleteItems = model<number[]>([])
  selectItems = model<any[]>([])

  isDarkMode = signal<boolean>(document.body.classList.contains('dark-mode'))
  selectedRadio = model<number | null>(null);

  editItem = output<any>()

  withViewModeScanner = input<boolean>(false)
  etiquetaRef = viewChildren<DobleInputBuscarComponent>('etiqueta')
  autoFocusNext = signal<boolean>(false)
  hasFieldEtiqueta = computed(() => this.columns().some(col => col.fieldname == 'etiqueta' && col.visible))

  editEtiqueta = output<any>()
  keyDocumento = input<string>('')

  ngOnInit(): void {
    asignarFactoresComercial(this.factores, this.sesion)
  }

  toggleAutoFocus(event: Event) {
    const input = event.target as HTMLInputElement
    this.autoFocusNext.set(input.checked)
  }

  concatenarValue(obj: any, value: string[]) {
    let result = ''
    value.forEach(el => {
      result += obj[el]
    })
    return result
  }

  selectRow(index: any) {
    if (this.identifier().length < 1) {
      return this.selectedRow.set(index)
    }
    this.selectedRow.set(this.concatenarValue(index, this.identifier()))
  }

  getSituacionNumberFromColumns(row: any, columns: any[]): number {
    const situacionColumn = columns.find(col => col.type == 'situacion_number');
    if (situacionColumn) {
      return row[situacionColumn.prop] || 0;
    }
    return 0
  }

  focusData(data: any) {
    this.valueTemporal = data
  }

  validarData(value: any) {
    if (this.valueTemporal == value) {
      return false
    }
    this.valueTemporal = null
    return true
  }

  toogleItem(index: number, event: Event) {
    const input = event.target as HTMLInputElement
    if (input.checked) {
      this.deleteItems.update(de => [...(de || []), index])
    } else {
      this.deleteItems.update(de => (de || []).filter(d => d != index))
    }
  }

  allCheck(event: Event) {
    const input = event.target as HTMLInputElement

    if (input.checked) {
      const total = this.rows().length
      if (this.lastItemDisabled()) {
        this.deleteItems.set(Array.from({ length: total - 1 }, (_, i) => i))
      } else {
        this.deleteItems.set(Array.from({ length: total }, (_, i) => i))
      }
    } else {
      this.deleteItems.set([])
    }
  }

  validaAllCheck() {
    const total = this.rows().length
    if (this.lastItemDisabled() && total > 1) return this.deleteItems().length == (total - 1)
    if (this.lastItemDisabled() && total <= 1) return false
    return this.deleteItems().length == total
  }

  isItemSelected(index: number): boolean {
    return this.deleteItems().includes(index)
  }

  clickRadio(index: number) {
    if (this.lastItemDisabled() && this.validaLastRegistro(index)) {
      return
    }

    this.selectedRadio.set(index)
  }

  validaLastRegistro = (index: number) => {
    const registros = (this.rows() ?? []).length
    return registros == index + 1
  }

  limpiarNumero(numero: any) {
    if (typeof numero == 'string') return cleanNumber(numero)
    if (!numero) return 0
    return numero
  }

  widthDefault = (column: any) => {
    if ((column.tipo == 'input' || column.tipo == 'input-number' || column.tipo == 'input-decimal') && column.width < 100) {
      return 100
    }
    return column.width
  }

  manejarDataEtiqueta(data: EtiquetaArticulo, row: any) {
    row.etiqueta = data.ETIQUETA
    row.fvenci = data.FVENCI
    row.ancho = data.ANCHO
    row.lote = data.LOTE
    row.acabado = data.ACABADO
    row.nrocarrete = data.NROCARRETE
    row.chasis = data.CHASIS
    row.motor = data.MOTOR
    row.opnumdoc = data.OPNUMDOC
    this.editEtiqueta.emit({ dataEtiqueta: data, rowData: row });
    if (!row.codart) {
      const mappedRow = this.mapEtiquetaToRow(data, row);
      const newInsert = generarItemDetalleOfInputEtiqueta(
        mappedRow,
        this.decimalPipe,
        this.factores.pipeCantidad,
        this.factores.pipePrecio
      )
      const format = this.generateMock(mappedRow)
      this.updateRows(row, newInsert, format)
    }

    if (this.autoFocusNext()) {
      setTimeout(() => {
            const etiquetaComponent =
          this.etiquetaRef()[this.etiquetaRef().length - 1]
        etiquetaComponent?.focusInput()
      },0)
    }
  }

  private generateMock(row: any): any[] {
    return mockItems.map(item => ({ ...item, positi: row.positi + 1, codalm: this.sesion.getAlmacenDefecto(), tipinv: row.tipinv }))
  }

  private updateRows(row: any, newInsert: any, format: any[]) {
    this.rows.update(r => {
      const index = r.indexOf(row)
      let newRows = [...r, ...format]
      if (index != -1) newRows[index] = { ...row, ...newInsert }
      return newRows
    })
  }

  private mapEtiquetaToRow(data: EtiquetaArticulo, row: any): any {
    return {
      ...row, codart: data.CODART, descri: data.DESART, tipinv: data.TIPINV,
      codalm: data.CODALM, coduni: data.CODUNI, consto: data.CONSTO
    }
  }

  limpiarEtiqueta(event: boolean, row: any) {
    if (!event) {
      row = { ...row, etiqueta: '', fvenci: '', ancho: null, lote: '', acabado: '', nrocarrete: '', chasis: '', motor: '', opnumdoc: '' }
    }
  }

  generateKeyDisabled = (item: any, column: any) => {
    if (column.disabled && typeof column.disabled === 'function') {
      return column.disabled(item);
    }
    const generate = `disabled${column.fieldname}`
    return item[generate] ?? false
  }

  generateValueContainer = () => {
    if (this.position() == 'flex' && this.altoContainer()) {
      return 'calc(100vh - ' + this.altoContainer() + 'px)'
    }
    if (this.position() == 'block' && this.altoContainer()) {
      return this.altoContainer() + 'px'
    }
    return ''
  }

  validaAccionDescri = (index: number) => {
    const rows = (this.rows() ?? []).length - 1
    return this.lastItemDisabled() && index == rows
  }

  validarFunction = (value: any) => {
    if (typeof value === 'function') return value
    return null;
  }

  validaEdit(positi: number) {
    if (this.lastItemDisabled() && this.validaLastRegistro(positi)) return false
    return true
  }
  manejarDataAfecto(data: any, row: any) {
    row.dtipafec = data.descri
  }
  limpiarAfecto(event: boolean, row: any) {
    if (!event) {
      row.dtipafec = ''
    }
  }
}
