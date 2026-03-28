import { DecimalPipe, NgClass, NgTemplateOutlet } from '@angular/common';
import { Component, computed, contentChild, effect, ElementRef, HostListener, inject, input, linkedSignal, model, output, QueryList, signal, TemplateRef, untracked, viewChild, ViewChild, ViewChildren } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { dropdownAnimation, fadeInOut } from '@directive/animaciones/fade-animation';
import { AnimatedCheckboxDirective, CardMobileComponent, CellRender, CellRendered, DropdownCdkComponent, FormateadorService, SelectedRow, TABLE_EVENTS, TableData } from 'ng-components-tsi';
import { formatNumber, validarBoolean } from 'shared-tsi';

export interface CustomTotalizer {
  fieldname: string
  calculate: (rows: any[]) => number
  format?: (value: number) => string
}

@Component({
  selector: 'app-table-ultimate',
  imports: [DropdownCdkComponent, FormsModule, NgClass, NgTemplateOutlet, CardMobileComponent, AnimatedCheckboxDirective],
  templateUrl: './table-ultimate.component.html',
  styleUrl: './table-ultimate.component.scss',
  animations: [fadeInOut, dropdownAnimation]
})
export class TableUltimateComponent {


  tableHeaders = viewChild<QueryList<ElementRef>>('thElement')
  customActions = contentChild<TemplateRef<any>>('customActions')
  anchor = viewChild<ElementRef<HTMLTableRowElement>>('anchor')

  private readonly formateador = inject(FormateadorService)
  private decimalPipe = inject(DecimalPipe)
  titleTabla = input<string>('Contrato')
  rows = input<any[]>([])
  columns = input<any[]>([])
  withDetails = input<boolean>(false)
  withFiltro = input<boolean>(false)
  altoContainer = input<number>()
  colorHeader = input<'normal' | 'light'>('normal')

  busqueda = signal<string>('')
  selectedRow = model<any>(null)
  identifier = input<string[]>([])

  altoContenedor = signal<number>(0)
  withHeight = input<boolean>(false)
  rendered = input<CellRendered[]>([])
  withTotal = input<boolean>(false)
  withCheckbox = input<boolean>(false)
  selectItems = model<SelectedRow<any>[]>([])
  isDarkMode = input<boolean>(false)

  sortColumn: string | null = null
  sortDirection: 'asc' | 'desc' = 'asc'
  expandedRows: number = -1

  activeMobileMode = input<boolean>(true)

  /* VARIABLES PARA OPTIMIZAR */
  dataVirtual = signal<any[]>([])
  isLoading = signal(false);
  isLoadingResponsive = signal(false)

  private loadedCount = 0;
  private observer!: IntersectionObserver;
  maxItems = input<number>(50)
  batchSize = input<number>(40)

  rowClassFn = input<(row: any) => string | string[] | Record<string, boolean>>(null);
  rowDisabledFn = input<((row: any) => boolean) | null>(null);
  rowEvent = output<any>()

  rowFormat = computed(() => this.formateador.procesarLista(this.rows(), this.columns()))

  selectAllOnLoad = input<boolean>(false);
  customTotalizers = input<CustomTotalizer[]>([])

  rowFilter = linkedSignal(() => {
    const term = this.busqueda().toLowerCase()
    const currentRows = this.rowFormat?.() || []
    return currentRows.filter(item => this.filtraItem(item, term))
  })

  filtrarColumnas = linkedSignal(() => {
    const columns = this.columns()
    const filtro: { [caption: string]: boolean } = {}
    columns.forEach((col) => {
      if (col.fieldname) {
        filtro[col.fieldname] = true
      }
    })
    return filtro
  })

  toggleFiltros(event: Event) {
    const checked = (event.target as HTMLInputElement).checked
    const filtros = this.filtrarColumnas()
    Object.keys(filtros).forEach(key => {
      filtros[key] = checked
    })
  }

  visibilidadColumn = linkedSignal(() => {
    const columnVisibility: { [key: string]: boolean } = {}
    this.columns().forEach(col => {
      if (col.fieldname) {
        columnVisibility[col.fieldname] = true
      }
    })
    return columnVisibility
  })

  concatenarValue(obj: any, value: string[]) {
    let result = ''
    value.forEach(el => {
      result += obj[el]
    })
    return result
  }

  isMobile = signal<boolean>(window.innerWidth <= 768)

  private initialized = false; // BANDERA PARA SOLO UNA CARGA INICIAL

  constructor() {
    effect(() => {
      const size = (this.rowFilter() ?? []).length

      const alto = this.altoContainer()
      if (alto > 0 && alto < this.altoContenedor()) {
        setTimeout(() => {
          this.altoContenedor.set(alto)
        }, 300)
      }
      if (alto > 0 && alto > this.altoContenedor()) {
        this.altoContenedor.set(alto)
      }

      const selected = untracked(() => this.selectedRow())
      if (size > 0 && selected) {
        queueMicrotask(() => {
          const el = document.getElementById('row_table_' + selected)
          el?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
        })
      }
    })

    effect(() => this.resetSroll());

    effect(() => {
      if (!this.activeMobileMode()) return
      this.isMobile();
      this.isLoadingResponsive.set(true);
      setTimeout(() => this.isLoadingResponsive.set(false), 200);
    });

    effect(() => {
      if (this.anchor()) {
        this.actionsAnchor()
      }
    })

    effect(() => {
      const rows = this.rowFilter();
      const shouldSelectAll = this.selectAllOnLoad();
      if (!rows?.length) return;
      if (!shouldSelectAll) return;
      if (this.initialized) return;
      this.initialized = true;
      this.checkAll(true)
    });
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    if (!this.activeMobileMode()) return
    this.isMobile.set(event.target.innerWidth <= 768);
  }

  resetSroll() {
    const filtered = this.rowFilter();
    const firstBatch = filtered.slice(0, this.batchSize());
    this.dataVirtual.set(firstBatch);
    this.loadedCount = firstBatch.length;
  }

  actionsAnchor() {
    this.observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && this.loadedCount < this.rowFilter().length && !this.isLoading()) {
        this.loadMore();
      }
    });
    this.observer.observe(this.anchor().nativeElement);
  }

  selectRow(index: any) {
    if (this.identifier().length < 1) {
      return this.selectedRow.set(index)
    }
    this.selectedRow.set(this.concatenarValue(index, this.identifier()))
  }

  sortTable(column: string) {
    if (this.sortColumn == column) {
      this.sortDirection = this.sortDirection == 'asc' ? 'desc' : 'asc'
    } else {
      this.sortColumn = column
      this.sortDirection = 'asc'
    }

    const sorted = [...this.rowFilter()].sort((a, b) => {
      const valueA = a[column] ?? '';
      const valueB = b[column] ?? '';

      if (typeof valueA === 'number' && typeof valueB === 'number') {
        return this.sortDirection === 'asc'
          ? valueA - valueB
          : valueB - valueA;
      }

      // VALIDACION ADICIONAL, SI ES TEXTO ,PERO NUMEROS
      const numA = Number(valueA);
      const numB = Number(valueB);

      if (!isNaN(numA) && !isNaN(numB)) {
        return this.sortDirection === 'asc'
          ? numA - numB
          : numB - numA;
      }

      return this.sortDirection === 'asc'
        ? valueA.toString().localeCompare(valueB.toString())
        : valueB.toString().localeCompare(valueA.toString());
    });

    this.rowFilter.set(sorted);
    this.resetSroll()

    // this.dataVirtual().sort((a, b) => {
    //   const valueA = a[column] ?? ''
    //   const valueB = b[column] ?? ''

    //   if (typeof valueA == 'number' && typeof valueB == 'number') {
    //     return this.sortDirection == 'asc' ? valueA - valueB : valueB - valueA
    //   } else {
    //     return this.sortDirection == 'asc'
    //       ? valueA.toString().localeCompare(valueB.toString())
    //       : valueB.toString().localeCompare(valueA.toString())
    //   }
    // })
  }

  toggleExpandRow(index: number) {
    this.expandedRows = this.expandedRows == index ? -1 : index
  }

  textoDigitado(event: Event) {
    const value = (event.target as HTMLInputElement).value
    this.busqueda.set(value)
  }

  getHighlight(text: any, fieldname: string): string {
    if (text == null) {
      text = ''
    }
    if (!this.filtrarColumnas()[fieldname] || !this.busqueda()) return text
    if (typeof text !== 'string') {
      text = text.toString()
    }
    const regex = new RegExp(`(${this.busqueda()})`, 'gi')
    return text?.replace(regex, '<mark>$1</mark>')
  }

  getSituacionNumberFromColumns(row: any, columns: any[]): number {
    const situacionColumn = columns.find(col => col.type == 'situacion_number')
    if (situacionColumn) {
      return row[situacionColumn.prop] || 0
    }
    return 0
  }

  private filtraItem(item: any, term: string): boolean {
    const columnasActivas = Object.entries(this.filtrarColumnas())
      .filter(([_campo, activo]) => activo)
    return columnasActivas.some(([campo]) => {
      const raw = item[campo];
      const formatted = item._format?.[campo];
      const valor = (formatted ?? raw ?? '').toString().toLowerCase();
      return valor.includes(term)
    })
  }

  validaVisibilidad(value: boolean) {
    return validarBoolean(value)
  }

  isCheckboxDisabled(row: any): boolean {
    return this.rowDisabledFn?.()?.(row) ?? false
  }

  allCheck(event: Event) {
    const input = event.target as HTMLInputElement
    const checked = input.checked
    this.rowEvent.emit({ usecase: TABLE_EVENTS.CHECK_ALL, data: checked })
    this.checkAll(checked)
  }

  checkAll(checked: boolean) {
    if (checked) {
      const total = this.rowFilter()
        .filter(r => !this.isCheckboxDisabled(r))
        .map(r => ({ id: r.idListTsi, data: r }))
      this.selectItems.set(total)
    } else {
      this.selectItems.set([])
    }
  }

  validaAllCheck(): boolean {
    const selectable = this.rowFilter().filter(r => !this.isCheckboxDisabled(r))
    const selectedIds = new Set(this.selectItems().map(s => s.id));
    return selectable.length > 0 && selectable.every(row => selectedIds.has(row.idListTsi));
  }

  isItemSelected(id: string): boolean {
    return this.selectItems().some(item => item.id == id)
  }

  toogleItem(idList: string, event: Event) {
    const row = this.rowFormat().find(r => r.idListTsi == idList)
    if (!row || this.isCheckboxDisabled(row)) {
      return
    }

    const input = event.target as HTMLInputElement
    const checked = input.checked
    this.rowEvent.emit({ usecase: TABLE_EVENTS.CHECK_ROW, data: { row, checked } })
    if (checked) {
      const item: SelectedRow<any> = { id: idList, data: row };
      this.selectItems.update(sel => [...sel, item])
      return
    }
    this.selectItems.update(sel => sel.filter(s => s.id != idList))
  }


  resolveCell(col: string, row: any): CellRender | null {
    const value = row[col]
    const r = this.rendered().find(r => r.matches(col, value, row))
    return r ? r.render(value, row) : null
  }

  getTotals(fieldname: string): string {
    const itemsSelected = this.withCheckbox() ? this.selectItems().map(item => JSON.parse(item?.toString())) : this.rowFormat()

    const customTotalizer = this.customTotalizers().find(ct => ct.fieldname == fieldname)

    if (customTotalizer) {
      const total = customTotalizer.calculate(itemsSelected)
      return customTotalizer.format ? customTotalizer.format(total) : formatNumber(this.decimalPipe, total)
    }

    if (!this.columns().find(c => c.fieldname == fieldname)?.totalizable) {
      return ''
    }

    const final = itemsSelected.reduce((acc, row) => {
      const val = row[fieldname]
      return acc + (typeof val == 'number' ? val : 0)
    }, 0)

    return formatNumber(this.decimalPipe, final)
  }

  shouldTotalize(fieldname: string): boolean {
    const column = this.columns().find(c => c.fieldname == fieldname)
    const hasCustomTotalizer = this.customTotalizers().some(ct => ct.fieldname === fieldname)
    return (column?.totalizable || hasCustomTotalizer)
  }

  getColspanBeforeTotals(): number {
    let columnasFijasAntes = 0
    if (this.withCheckbox()) columnasFijasAntes++
    if (this.withDetails()) columnasFijasAntes++
    if (this.customActions()) columnasFijasAntes++
    const customFieldnames = this.customTotalizers().map(ct => ct.fieldname)
    const firstTotalizableIndex = this.columns().findIndex(c => c.totalizable || customFieldnames.includes(c.fieldname))
    if (firstTotalizableIndex == -1) return columnasFijasAntes + this.columns().length
    return columnasFijasAntes + firstTotalizableIndex;
  }

  getRowClass(row: any): { [key: string]: boolean } {
    return {
      'text-error': row.situac == 'J',
      'text-alerta': row.situac == 'L'
    }
  }

  getPosition(col: TableData): string {
    if (col.position) return `text-${col.position}`
    if (['decimal', 'number'].includes(col.tipo)) return `text-end`
    if (['fecha', 'date'].includes(col.tipo)) return `text-center`
    return 'text-start'
  }

  private loadMore() {
    this.isLoading.set(true);
    setTimeout(() => {

      const current = this.dataVirtual();
      const next = this.rowFilter().slice(this.loadedCount, this.loadedCount + this.batchSize());
      const merged = [...current];
      for (const item of next) {
        if (!merged.some(x => x.idListTsi === item.idListTsi)) {
          merged.push(item);
        }
      }
      this.dataVirtual.set(merged);
      this.loadedCount += next.length;
      this.isLoading.set(false);
    }, 100);
  }

  onClick(row: any) {
    this.rowEvent.emit({ usecase: TABLE_EVENTS.CLICK, data: row })
  }
  onDoubleClick(row: any) {
    this.rowEvent.emit({ usecase: TABLE_EVENTS.DOUBLE_CLICK, data: row })
  }
  onRightClick(event: MouseEvent, row: any) {
    event.preventDefault();
    this.rowEvent.emit({ usecase: TABLE_EVENTS.RIGHT_CLICK, data: row })
  }
}