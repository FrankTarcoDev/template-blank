import { Component, computed, effect, inject, signal, TemplateRef, viewChild } from '@angular/core';
import { ButtonComponent, CellRendered, MdGenericoComponent, ToastService, TableUltimateComponent } from 'ng-components-tsi';
import { AuditoriaTypes } from '../../models/auditoria-type';
import { dataTableAuditoriaArticulo, dataTableAuditoriaContacto, dataTableAuditoriaPlanCuentas, dataTableAuditoriaInfo, dataTableAuditoriaTipoCambio, dataTableAuditoriaTransportista, dataTableAuditoriaInterlocutor, dataTableAuditoriaOperaciones, dataTableAuditoriaPeriodoContable, dataTableAuditoriaTipoAnalitica, dataTableAuditoriaProyectos, dataTableAuditoriaCentroCostos, dataTableAuditoriaLibrosContables, dataTableAuditoriaLibroDetalle, dataTableAuditoriaCuentasLibros, dataTableAuditoriaTiposDocumento, dataTableAuditoriaMotivoDestino, dataTableAuditoriaCheques, dataTableAuditoriaUbicacion, dataTableAuditoriaCierreContableCab } from '../../utils/datatable';
import { Auditoria } from '../../models/auditoria.model';
import { formatDateToDDMMYYYY } from 'shared-tsi';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-md-auditoria',
  imports: [FormsModule, MdGenericoComponent, ButtonComponent, TableUltimateComponent],
  template: `
    <app-md-generico [title]="isCodigo ? mapTitleCod[type] : mapTitle[type]" type="5"> 
      <ng-template #body>
        @if(isCodigo){
        <div class="pb-3">
          <app-button color="azul" texto="Comparar body" icon="check" (accion)="openJSONPage()" [disabled]="!haveTwoSelectedRows()"/>
            @if(!haveTwoSelectedRows()){
            <small class="text-muted">
              Selecciona 2 registros para comparar ({{ selectedRows().length }}/2)
            </small>
            }
        </div>
        }

        <div class="col-md-12">
          <app-table-ultimate [rows]="data" [columns]="tableHeader()" [altoContainer]="295" [rendered]="condicionesCeldas" [activeMobileMode]="false" > 
            @if(isCodigo){
              <ng-template #customActions let-row>
            <i class="fa fa-download fs-6 px-2 py-2 my-1 rounded-2 text-secondary shadow-sm cursor-pointer" (click)="downloadJSON(row)"
                title="Descargar JSON">
            </i>
            <i class="fa fa-eye fs-6 px-2 py-2 my-1 rounded-2 text-secondary shadow-sm cursor-pointer" (click)="showJSON(row)"
                title="Ver JSON">
            </i>
            <i class="fa fa-copy fs-6 px-2 py-2 my-1 rounded-2 text-secondary shadow-sm cursor-pointer" (click)="copyJSON(row)"
                title="Copiar JSON">
            </i>
              </ng-template>
            }            
            <ng-template #accionTemplate let-row let-column="column">
              @if (column.fieldname == 'selected') {
                <div class="text-center">
                  <label>
                    <input 
                      type="checkbox"
                      (change)="createRow(row)"
                      [(ngModel)]="row._selected"
                      class="form-check-input fs-8 border border-secondary mt-1" 
                      [disabled]="isDisabled(row)">
                  </label>
                </div>
              }
            </ng-template>
          </app-table-ultimate>
        </div>
      </ng-template>
    </app-md-generico>
  `
})

export class MdAuditoriaComponent {

  private readonly toast = inject(ToastService)

  accionTemplate = viewChild<TemplateRef<any>>('accionTemplate')

  selectedRows = signal<Auditoria[]>([])
  haveTwoSelectedRows = computed(() => this.selectedRows().length >= 2)

  tableHeader = signal<any[]>([])

  isCodigo: boolean = false
  dataRow: any = null
  glosario: any = null
  type: AuditoriaTypes = AuditoriaTypes.CLIENTE

  mapTitle = {
    [AuditoriaTypes.CLIENTE]: 'Historial de eliminación de clientes',
    [AuditoriaTypes.PROVEEDOR]: 'Historial de eliminación de proveedores',
    [AuditoriaTypes.ARTICULO]: 'Historial de eliminación de artículos',
    [AuditoriaTypes.PLAN_CUENTAS]: 'Historial de eliminación del plan de cuentas',
    [AuditoriaTypes.TRANSPORTISTA]: 'Historial de eliminación de transportistas',
    [AuditoriaTypes.CONTACTO]: 'Historial de eliminación de contactos',

    [AuditoriaTypes.OPERACIONES]: 'Historial de eliminación de operaciones',
    [AuditoriaTypes.PERIODO_CONTABLE]: 'Historial de eliminación de períodos contables',
    [AuditoriaTypes.TIPO_ANALITICA]: 'Historial de eliminación de tipos de analítica',
    [AuditoriaTypes.PROYECTOS]: 'Historial de eliminación de proyectos',
    [AuditoriaTypes.CENTRO_COSTOS]: 'Historial de eliminación de centros de costos',
    [AuditoriaTypes.LIBROS_CONTABLES]: 'Historial de eliminación de libros contables',
    [AuditoriaTypes.LIBRO_DETALLE]: 'Historial de eliminación de detalle de libros',
    [AuditoriaTypes.CUENTAS_LIBROS]: 'Historial de eliminación de cuentas por libros',
    [AuditoriaTypes.TIPOS_DOCUMENTO]: 'Historial de eliminación de tipos de documento',
    [AuditoriaTypes.MOTIVO_DESTINO]: 'Historial de eliminación de motivos de destino',
    [AuditoriaTypes.CHEQUES]: 'Historial de eliminación de cheques',
    [AuditoriaTypes.UBICACION]: 'Historial de eliminación de ubicaciones',
    [AuditoriaTypes.CIERRE_CONTABLE_CAB]: 'Historial de eliminación de cierres contables'
  }

  get mapTitleCod() {
    return {
      [AuditoriaTypes.TIPO_CAMBIO]: `Historial de auditoría "${formatDateToDDMMYYYY(this.dataRow?.fecha) ?? ''} - ${this.dataRow?.moneda ?? ''}"`,
      [AuditoriaTypes.CLIENTE]: `Historial de auditoría "${this.dataRow?.codcli ?? ''} - ${this.dataRow?.razonc ?? ''}"`,
      [AuditoriaTypes.PROVEEDOR]: `Historial de auditoría "${this.dataRow?.codpro ?? ''} - ${this.dataRow?.razonc ?? ''}"`,
      [AuditoriaTypes.ARTICULO]: `Historial de auditoría "${this.dataRow?.codart ?? ''} - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.PLAN_CUENTAS]: `Historial de auditoría "${this.dataRow?.cuenta ?? ''} - ${this.dataRow?.nombre ?? ''}"`,
      [AuditoriaTypes.TRANSPORTISTA]: `Historial de auditoría "${this.dataRow?.codtra ?? ''} - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.CONTACTO]: `Historial de auditoría "${this.dataRow?.codcont ?? ''} - ${this.dataRow?.nomcont ?? ''}"`,

      [AuditoriaTypes.OPERACIONES]: `Historial de auditoría "${this.dataRow?.codban ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.PERIODO_CONTABLE]: `Historial de auditoría "${this.dataRow?.sistema ?? ''} - ${this.dataRow?.periodo ?? ''}"`,
      [AuditoriaTypes.TIPO_ANALITICA]: `Historial de auditoría "${this.dataRow?.codtana ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.PROYECTOS]: `Historial de auditoría "${this.dataRow?.codigo ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.CENTRO_COSTOS]: `Historial de auditoría "${this.dataRow?.codigo ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.LIBROS_CONTABLES]: `Historial de auditoría "${this.dataRow?.codlib ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.LIBRO_DETALLE]: `Historial de auditoría "${this.dataRow?.codlib ?? ''} - ${this.dataRow?.periodo ?? ''} - ${this.dataRow?.mes ?? ''}"`,
      [AuditoriaTypes.CUENTAS_LIBROS]: `Historial de auditoría "${this.dataRow?.motivo ?? ''}" - ${this.dataRow?.cuenta ?? ''} - ${this.dataRow?.nombre ?? ''}"`,
      [AuditoriaTypes.TIPOS_DOCUMENTO]: `Historial de auditoría "${this.dataRow?.codigo ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.MOTIVO_DESTINO]: `Historial de auditoría "${this.dataRow?.codigo ?? ''}" - ${this.dataRow?.descri ?? ''}"`,
      [AuditoriaTypes.CHEQUES]: `Historial de auditoría "${this.dataRow?.codban ?? ''}" - ${this.dataRow?.desban ?? ''}"`,
      [AuditoriaTypes.UBICACION]: `Historial de auditoría "${this.dataRow?.codubi ?? ''}" - ${this.dataRow?.desubi ?? ''}"`,
      [AuditoriaTypes.CIERRE_CONTABLE_CAB]: `Historial de auditoría "${this.dataRow?.orden ?? ''}" - ${this.dataRow?.nombre ?? ''}"`
    }
  }

  datatable = {
    [AuditoriaTypes.TIPO_CAMBIO]: dataTableAuditoriaTipoCambio,
    [AuditoriaTypes.CLIENTE]: dataTableAuditoriaInterlocutor,
    [AuditoriaTypes.PROVEEDOR]: dataTableAuditoriaInterlocutor,
    [AuditoriaTypes.ARTICULO]: dataTableAuditoriaArticulo,
    [AuditoriaTypes.PLAN_CUENTAS]: dataTableAuditoriaPlanCuentas,
    [AuditoriaTypes.TRANSPORTISTA]: dataTableAuditoriaTransportista,
    [AuditoriaTypes.CONTACTO]: dataTableAuditoriaContacto,

    [AuditoriaTypes.OPERACIONES]: dataTableAuditoriaOperaciones,
    [AuditoriaTypes.PERIODO_CONTABLE]: dataTableAuditoriaPeriodoContable,
    [AuditoriaTypes.TIPO_ANALITICA]: dataTableAuditoriaTipoAnalitica,
    [AuditoriaTypes.PROYECTOS]: dataTableAuditoriaProyectos,
    [AuditoriaTypes.CENTRO_COSTOS]: dataTableAuditoriaCentroCostos,
    [AuditoriaTypes.LIBROS_CONTABLES]: dataTableAuditoriaLibrosContables,
    [AuditoriaTypes.LIBRO_DETALLE]: dataTableAuditoriaLibroDetalle,
    [AuditoriaTypes.CUENTAS_LIBROS]: dataTableAuditoriaCuentasLibros,
    [AuditoriaTypes.TIPOS_DOCUMENTO]: dataTableAuditoriaTiposDocumento,
    [AuditoriaTypes.MOTIVO_DESTINO]: dataTableAuditoriaMotivoDestino,
    [AuditoriaTypes.CHEQUES]: dataTableAuditoriaCheques,
    [AuditoriaTypes.UBICACION]: dataTableAuditoriaUbicacion,
    [AuditoriaTypes.CIERRE_CONTABLE_CAB]: dataTableAuditoriaCierreContableCab
  }

  datatableCod = {
    [AuditoriaTypes.TIPO_CAMBIO]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CLIENTE]: dataTableAuditoriaInfo,
    [AuditoriaTypes.PROVEEDOR]: dataTableAuditoriaInfo,
    [AuditoriaTypes.ARTICULO]: dataTableAuditoriaInfo,
    [AuditoriaTypes.PLAN_CUENTAS]: dataTableAuditoriaInfo,
    [AuditoriaTypes.TRANSPORTISTA]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CONTACTO]: dataTableAuditoriaInfo,

    [AuditoriaTypes.OPERACIONES]: dataTableAuditoriaInfo,
    [AuditoriaTypes.PERIODO_CONTABLE]: dataTableAuditoriaInfo,
    [AuditoriaTypes.TIPO_ANALITICA]: dataTableAuditoriaInfo,
    [AuditoriaTypes.PROYECTOS]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CENTRO_COSTOS]: dataTableAuditoriaInfo,
    [AuditoriaTypes.LIBROS_CONTABLES]: dataTableAuditoriaInfo,
    [AuditoriaTypes.LIBRO_DETALLE]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CUENTAS_LIBROS]: dataTableAuditoriaInfo,
    [AuditoriaTypes.TIPOS_DOCUMENTO]: dataTableAuditoriaInfo,
    [AuditoriaTypes.MOTIVO_DESTINO]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CHEQUES]: dataTableAuditoriaInfo,
    [AuditoriaTypes.UBICACION]: dataTableAuditoriaInfo,
    [AuditoriaTypes.CIERRE_CONTABLE_CAB]: dataTableAuditoriaInfo
  }

  codigoKey = {
    [AuditoriaTypes.TIPO_CAMBIO]: 'fecha',
    [AuditoriaTypes.CLIENTE]: 'codcli',
    [AuditoriaTypes.PROVEEDOR]: 'codpro',
    [AuditoriaTypes.ARTICULO]: 'codart',
    [AuditoriaTypes.PLAN_CUENTAS]: 'cuenta',
    [AuditoriaTypes.TRANSPORTISTA]: 'codtra',
    [AuditoriaTypes.CONTACTO]: 'codcont',

    [AuditoriaTypes.OPERACIONES]: 'codban',
    [AuditoriaTypes.PERIODO_CONTABLE]: 'periodo',
    [AuditoriaTypes.TIPO_ANALITICA]: 'codtana',
    [AuditoriaTypes.PROYECTOS]: 'codigo',
    [AuditoriaTypes.CENTRO_COSTOS]: 'codigo',
    [AuditoriaTypes.LIBROS_CONTABLES]: 'codlib',
    [AuditoriaTypes.LIBRO_DETALLE]: 'codlib',
    [AuditoriaTypes.CUENTAS_LIBROS]: 'motivo',
    [AuditoriaTypes.TIPOS_DOCUMENTO]: 'codigo',
    [AuditoriaTypes.MOTIVO_DESTINO]: 'codigo',
    [AuditoriaTypes.CHEQUES]: 'codban',
    [AuditoriaTypes.UBICACION]: 'codubi',
    [AuditoriaTypes.CIERRE_CONTABLE_CAB]: 'orden'
  }

  mapMethods = {
    'POST': 'REGISTRO',
    'PUT': 'ACTUALIZACIÓN'
  }

  data: Auditoria[] = []

  condicionesCeldas: CellRendered[] = [
    { matches: (col) => col == 'apimethod', render: (value) => ({ class: 'fw-6', text: this.mapMethods[value] }) }
  ]

  isDisabled(row: Auditoria): boolean { return this.selectedRows().length >= 2 && !row._selected }

  constructor() {
    effect(() => {
      if (this.accionTemplate()) {
        this.tableHeader.set(this.generateHeader())
      }
    })
  }

  generateHeader() {
    const baseColumns = this.isCodigo ? this.datatableCod[this.type] : this.datatable[this.type]
    if (!this.isCodigo) return [...baseColumns]
    const columnCheck = { caption: '', fieldname: 'selected', width: 50, template: this.accionTemplate() }
    return [columnCheck, ...baseColumns]
  }

  createRow(row: Auditoria) {
    if (row._selected) {
      this.selectedRows.update(rows => [...rows, row])
    } else {
      this.selectedRows.update(rows => rows.filter(r => r != row))
    }
  }

  downloadJSON(item: any): void {
    try {
      const dataObj = JSON.parse(item.apibody)
      const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' })
      const url = window.URL.createObjectURL(blob)

      const codeKey = this.codigoKey[this.type]
      const code = this.dataRow[codeKey]
      const index = this.data.indexOf(item) + 1
      const filename = `auditoria_${code}_${index}.json`

      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Error al descargar JSON:', error)
    }
  }

  showJSON(item: any): void {
    try {
      const dataObj = JSON.parse(item.apibody)
      const blob = new Blob([JSON.stringify(dataObj, null, 2)], { type: 'application/json' })
      const url = window.URL.createObjectURL(blob)
      window.open(url, '_blank')
    } catch (error) {
      console.error('Error al visualizar JSON:', error)
    }
  }

  copyJSON(item: Auditoria): void {
    try {
      const dataObj = JSON.parse(item.apibody);
      const jsonText = JSON.stringify(dataObj, null, 2);
      navigator.clipboard.writeText(jsonText).then(() => {
        this.toast.success('Éxito', 'JSON copiado al portapapeles.')
      }).catch(_err => {
        this.toast.error('Error', 'Error al copiar JSON.')
      })
    } catch (error) {
      this.toast.error('Error', 'Error al copiar JSON.')
    }
  }

  openJSONPage() {
    const url = 'https://json.erp.test.gtsi.pe/'
    const openUrl = window.open(url, '_blank')
    const sortedRows = [...this.selectedRows()].sort((a, b) => {
      const dateA = new Date(a.factua).getTime()
      const dateB = new Date(b.factua).getTime()
      if (dateA != dateB) {
        return dateA - dateB
      } else {
        return a.hactua.localeCompare(b.hactua)
      }
    })
    const [prev, current] = sortedRows
    const payload: any = {
      type: 'TSI_AUDIT_DIFF_LOAD',
      body_prev: JSON.stringify(prev.apibody),
      body_current: JSON.stringify(current.apibody),
      audit_prev: JSON.stringify({
        nomuactua: prev.nomuactua,
        uactua: prev.uactua,
        hactua: prev.hactua,
        factua: prev.factua
      }),
      audit_current: JSON.stringify({
        nomuactua: current.nomuactua,
        uactua: current.uactua,
        hactua: current.hactua,
        factua: current.factua
      }),
    }
    if (this.glosario) payload.glosario = JSON.stringify(this.glosario)
    if (openUrl) {
      setTimeout(() => {
        openUrl.postMessage(payload, '*')
      }, 1500)
    }
  }
}