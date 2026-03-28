import { Component, computed, inject, signal } from '@angular/core';
import { MdGenericoComponent, TableUltimateComponent, PaginadorComponent, handleResource, handleSuccessResult, handleEmptyResult, ToastService, AlertErrorService, SelectedRow, ButtonComponent, DropdownMenuComponent, DropdownOption, handleErrorsApi } from "ng-components-tsi";
import { Cheque, ChequeDetail } from '../../models/cheque.model';
import { ChequeService } from '../../data-access/cheque.service';
import { datatableDetalleChequeMantenimiento } from '../../utils/datatable';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ChequeManagerService } from '../../data-access/cheque-manager.service';
import { renderSituac } from '@shared/utils/general/render-table';
import { catchError, concatMap, finalize, from, of } from 'rxjs';

@Component({
  selector: 'app-md-detalle-cheque',
  imports: [MdGenericoComponent, TableUltimateComponent, PaginadorComponent, ButtonComponent, DropdownMenuComponent],
  templateUrl: './md-detalle-cheque.component.html',
  styles: ``,
  animations: [fadeInOut]
})
export class MdDetalleChequeComponent {

  private service = inject(ChequeService)
  private manager = inject(ChequeManagerService)

  private readonly toast = inject(ToastService)
  private readonly alertError = inject(AlertErrorService)

  header = datatableDetalleChequeMantenimiento
  data: Cheque = null
  limit = 100;
  offset = 0;

  dataList = signal<ChequeDetail[]>([])
  totalRegisters = computed(() => this.dataList().length)
  haveData = computed(() => this.totalRegisters() > 0)
  page = signal<number>(1)

  selected = signal<SelectedRow<ChequeDetail>[]>([])
  haveSelected = computed(() => this.selected().length > 0)
  textButton = computed(() => this.selected().length <= 1 ? 'Activar cheque' : 'Activar cheques')

  render = [renderSituac]

  safeTitle = () => {
    return `Detalle cheque ${this.data?.desban} - ${this.data?.desche}` 
  }

  opcionesDropdown(row: ChequeDetail): DropdownOption[] {
    return [
      { text: 'Anular cheque', icon: 'anular', action: () => this.anularActivar(row,1) },
      { text: 'Activar cheque', icon: 'check', action: () => this.anularActivar(row,2) },
    ]
  }

  ngOnInit(): void {
    if (!this.data) return
    this.findAll()
  }

  findAll() {
    const { codban, serie } = this.data
    this.service.getDetail(codban, null, serie, null, this.limit, this.offset).subscribe({
      next: (res) => this.dataList.set(res),
      error: () => handleEmptyResult(this.dataList, null, this.toast)
    })
  }

  loadData = async ({ offset, limit }: { offset: number; limit: number }): Promise<boolean> => {
    this.offset = offset
    this.limit = limit
    this.findAll()
    return true
  }

  private readonly mapActions = {
    1: {
      api: (row:ChequeDetail) => this.manager.anularDetalle(row),
      successMessage: 'Cheque anulado correctamente',
    },
    2: {
      api: (row:ChequeDetail) => this.manager.activarDetalle(row),
      successMessage: 'Cheque activado correctamente',
    }
  }
  // MANAGER
  anularActivar(row:ChequeDetail, usecase:number) {
    const actions = this.mapActions[usecase]
    if(!actions) return
    const { api, successMessage } = actions
    api(row).subscribe({
      next: () => {
        this.toast.success('Éxito', successMessage)
        this.findAll()
      },
      error: (err) => handleErrorsApi(err, this.alertError )
    })
  }

  activarMasivo() {
    if(!this.haveSelected()) return
    const selected = this.selected().map(s => s.data)
    const errores = new Set<string>()
    from(selected).pipe(
      concatMap( row => this.manager.activarDetalle(row).pipe(
        catchError(err => {
          errores.add(`Error al activar cheque ${row.serie} - ${row.correl}: ${err.error}`)
          return of(null)
        }) 
      )),
      finalize(() => {
        if(errores.size < selected.length){
          this.findAll()
        }
        if(errores.size > 0){
          const message = Array.from(errores).join('<br>')
          this.alertError.mostrarModalError(message)
        }
      })
    ).subscribe()
  }
}
