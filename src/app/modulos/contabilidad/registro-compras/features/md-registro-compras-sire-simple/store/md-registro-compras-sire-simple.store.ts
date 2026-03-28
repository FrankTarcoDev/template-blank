import { computed, inject, Injectable, signal, TemplateRef } from "@angular/core";
import { PlanCuentas } from "@archivos/plan-cuentas/models/plan-cuentas-model";
import { CentroCostoResponse } from "@contabilidad/configuracion/centro-costo/models/centro-costo-response.model";
import { validaItemTableSire } from "@contabilidad/registro-compras/helper/validaItemTableSire";
import { IDetraccion } from "@contabilidad/registro-compras/models/detraccion.store.interface";
import { RegistroComprasResponse } from "@contabilidad/registro-compras/models/registro-compras-response";
import { datatableRegistroComprasSire, datatableRegistroComprasSireDinamico } from "@contabilidad/registro-compras/utils/datatable-compras-sire";
import { SesionService } from "core-tsi";
import { TableData } from "ng-components-tsi";
import { FACTORES, formatFloat } from "shared-tsi";

@Injectable()
export class MdRegistroComprasSireSimpleStore {

    private sesion = inject(SesionService)

    dataList = signal<RegistroComprasResponse[]>([])
    dataLen = computed(() => this.dataList().length)

    altoContainer = 400
    wlabel = 100
    padding = 'pb-2'

    selectedRows = signal<string[]>([])
    haveSelected = computed(() => this.selectedRows().length > 0)

    canSave = computed(() => this.dataList().some(item => item.valid))

    header = signal<TableData[]>([])

    cuentaMap = signal(new Map<string, PlanCuentas>())
    ccostoMap = signal(new Map<string, CentroCostoResponse>())

    page = signal(1)
    libro:string
    periodo:number
    mes:number
    limit:number
    offset:number

    factorRefContable = this.sesion.getFactorByKey(FACTORES.requiereReferenciaContable.key)

    haveInputs = ['bienser', 'motivo', 'swafeccion', 'concep', 'ctagasto', 'ccosto', 'subccosto', 'proyec', 'fvenci']
    headerComplete = signal<boolean>(false)

    searchText = signal<string>('')
    searchList = computed(() => this.filter(this.searchText()))

    filter = (search:string) => {
        const text = search?.toLowerCase()
        return this.dataList().filter(item => {
            return item.tdocum?.toLowerCase().includes(text) ||
                item.nserie?.toLowerCase().includes(text) ||
                item.numero?.toLowerCase().includes(text) ||
                item.codpro?.toLowerCase().includes(text) ||
                item.razon?.toLowerCase().includes(text)
        })
    }

    enableCcosto = computed(() => {
        const cuentas = this.cuentaMap()
        return (id: string) => cuentas.get(id)?.ccosto == 'S'
    })

    enableSubccosto = computed(() => {
        const cuentas = this.ccostoMap()
        return (id: string) => cuentas.get(id)?.succcosto == 'S'
    })

    enableProyecto = computed(() => {
        const cuentas = this.cuentaMap()
        return (id: string) => cuentas.get(id)?.proyec == 'S'
    })

    setHeader(template:TemplateRef<any>) {
        const header = datatableRegistroComprasSireDinamico(this.libro)
        const newHeader = header.map(th => this.haveInputs.includes(th.fieldname) ? { ...th, template: template } : th)
        this.header.set(newHeader)
        // this.header.update(current => current.map(th => this.haveInputs.includes(th.fieldname) ? { ...th, template: template } : th))
        this.headerComplete.set(true)
    }

    setMainInfo(libro:string, periodo:number, mes:number) {
        this.libro = libro
        this.periodo = periodo
        this.mes = mes
    }

    setData(data: RegistroComprasResponse[]) {
        this.dataList.set(data)
    }

    setDisabledCcosto(id: string) {
        this.dataList.update(current => current.map(i => i.idListTsi == id ? {
            ...i,
            subccosto: '',
            dessubcco: '',
            disabledSubcco: false
        } : i))
    }

    setDisabledCuenta(id: string) {
        this.dataList.update(current => current.map(i => i.idListTsi == id ? {
            ...i,
            ccosto: '',
            desccosto: '',
            subccosto: '',
            dessubcco: '',
            proyec: '',
            desproyec: '',
            disabledCCosto: false,
            disabledSubcco: false,
            disabledProyec: false,
        } : i))

    }

    validateList = () => {
        this.cleanSelected()
        this.dataList.update(current => current.map(item => {
            const errores = validaItemTableSire(item, this.enableCcosto()(item.idListTsi),
                this.enableSubccosto()(item.idListTsi), this.enableProyecto()(item.idListTsi),
                this.factorRefContable)
            return { ...item, errores, valid: errores.length == 0 };
        }))
    }

    getSelected = () => this.dataList().filter(item => this.selectedRows().includes(item.idListTsi))

    cleanSelected = () => this.selectedRows.set([])

    setDetraccion = (item: RegistroComprasResponse, result:IDetraccion) => {
        const {tdetrac, clasTOperac, clasBYS, impdetrac, fdetrac, ddetrac } = result
        this.dataList.update(current => current.map(i => i.idListTsi == item.idListTsi 
            ? ({...i, tdetrac: Number(tdetrac), clasTOperac, clasBYS, impdetrac: formatFloat(impdetrac), fdetrac, ddetrac}) 
            : i))
    }
}