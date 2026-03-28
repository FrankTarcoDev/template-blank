import { NgClass } from '@angular/common';
import { Component, computed, effect, inject, signal } from '@angular/core';
import { PlanCuentasService } from '@archivos/plan-cuentas/data-access/plan-cuentas.service';
import { PlanCuentas } from '@archivos/plan-cuentas/models/plan-cuentas-model';
import { datatableHelpPlanCuentas } from '@archivos/plan-cuentas/utils/datatable-help';
import { TProyectos } from '@contabilidad/configuracion/proyectos/models/TProyectos.model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { renderActivoDinamico } from '@shared/utils/general/render-table';
import { MdGenericoComponent, DobleInputComponent, ToastService, FormateadorService, TableAdvanceComponent, CheckBoxComponent, InputComponent } from "ng-components-tsi";

@Component({
  selector: 'app-md-help-plan-cuentas',
  imports: [MdGenericoComponent, DobleInputComponent, TableAdvanceComponent, CheckBoxComponent, InputComponent, NgClass],
  templateUrl: './md-help-plan-cuentas.component.html'
})

export class MdHelpPlanCuentasComponent {

  private service = inject(PlanCuentasService)
  private toast = inject(ToastService)
  private modalService = inject(NgbActiveModal)
  private formateador = inject(FormateadorService)

  title = 'Consulta plan de cuentas'
  textAlerta = 'La consulta muestra 200 registros por página'
  unique = signal<boolean>(false)
  tableHeader = computed(() => datatableHelpPlanCuentas(this.unique()))

  lista = signal<PlanCuentas[]>([])
  haveData = computed(() => this.lista().length > 0)
  selectedItem = signal<PlanCuentas>(null)
  selectedItems = signal<string[]>([])
  
  haveSelected = computed(() => {
    const unique = this.unique()
    const selected = this.selectedItems()
    return unique ? !!this.selectedItem() : selected.length > 0
  })
  
  triggerAutosearch = signal<boolean>(false)

  proyec:string
  cuenta:string
  nombre:string
  moneda: string
  imputable:boolean
  balance:string

  ussed:string[] = []
  proyectos = signal<TProyectos[]>([])
  proyectosMode = computed(() => this.proyectos().length > 0)
  render = [renderActivoDinamico(['imputa', 'destino'])]

  blurCuenta = () => this.buscar(1);
  blurDescri = () => this.buscar(2)

  constructor() {
    effect(() => {
      if(this.triggerAutosearch()){
        this.blurCuenta()
        return
      }
    })
  }

  buscar(type:number){
    const peticion = {
      1: () => this.getCuentas(this.cuenta, null, this.moneda, this.imputable, this.balance),
      2: () => this.getCuentas(this.cuenta,this.nombre, this.moneda, this.imputable, this.balance)
    }
    peticion[type]()
  }

  getCuentas (cuenta?:string, nombre?:string, moneda?:string, imputable?:boolean, balance?:string) {
    this.selectedItems.set([])
    this.service.findAll(cuenta,nombre, moneda, imputable, null, balance).subscribe({
      next:(res)=> {
        const filtrar = res.filter(item => !this.ussed.includes(item.cuenta))
        if(filtrar.length == 0){
          this.toast.warning('','No se encontrarón resultados')
          this.lista.set([])
          return
        }
        const listaNueva = this.formateador.procesarLista(filtrar, this.tableHeader())
        this.selectedItems.set(listaNueva.map(item => JSON.stringify(item)))
        this.lista.set(listaNueva)
      },
      error:()=> {
        this.lista.set([])
        this.toast.warning('','No se encontrarón resultados')
      }
    })
  }

  send() {
    const result:PlanCuentas[] = this.unique() ? [this.selectedItem()] : this.selectedItems().map(item => ({...JSON.parse(item), codproyec:this.proyec}))
    this.modalService.close(result)
  }

  checkRow = (item:PlanCuentas) => this.selectedItem.set(item)
}
