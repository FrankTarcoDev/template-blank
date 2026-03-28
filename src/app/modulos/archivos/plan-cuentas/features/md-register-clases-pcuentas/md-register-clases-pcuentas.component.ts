import { Component, computed, inject, signal } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { InputClaseComponent, MdGenericoComponent, TableSimpleComponent, ToastService } from 'ng-components-tsi';
import { obtenerTipoClases, validarVacioAndNull } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { ClasesGenericasService } from '@configuracion/clases-genericas/data-access/clases-genericas.service';
import { ClasesGenericas } from '@configuracion/clases-genericas/models/clases-genericas';
import { ClasePlanCuentas } from '@plan-cuentas/models/plan-cuentas-model';
import { dataTableSelectClase } from '@plan-cuentas/utils/datatable';

@Component({
  selector: 'app-md-register-clases-pcuentas',
  imports: [MdGenericoComponent, TableSimpleComponent, InputClaseComponent],
  templateUrl: './md-register-clases-pcuentas.component.html'
})

export class MdRegisterClasesPcuentasComponent {

  private clasesGenericasService = inject(ClasesGenericasService)

  private readonly modalService = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  isUpdate: boolean = false

  sender = signal<ClasePlanCuentas>({
    vchar: null,
    vdate: null,
    ventero: null,
    vreal: null,
    vstrg: null,
    vtime: null,
    codigo: null,
    swflag: true
  })

  codigosAsignados: number[] = []
  selectEspecificacion = signal<ClasesGenericas>(null)
  haveEspecificacion = computed(() => !!this.selectEspecificacion())

  tableHeader = dataTableSelectClase
  dataList: ClasesGenericas[] = []

  validEspecificacion = computed(() => {
    const esp = this.selectEspecificacion()
    if (!esp) return false
    if (!validarVacioAndNull(this.sender()[this.getClase(esp)])) return false
    return true
  })

  ngOnInit(): void {
    if (this.isUpdate) {
      const codesp = this.dataList.find(item => item.clase == this.sender().clase)
      if (codesp) {
        this.change(codesp)
      }
    } else {
      this.dataList = this.dataList.filter(item => !this.codigosAsignados.includes(item.clase))
    }
  }

  getClase(data: ClasesGenericas): string {
    return obtenerTipoClases(data)
  }

  async change(row: ClasesGenericas) {
    this.sender.update(data => ({ ...data, clase: row.clase, claseDesc: row.descri }))
    const nuevo = this.handleValoresClase({ ...row })
    if (nuevo.vcodigo) {
      nuevo.codigos = await this.loadCodigos(nuevo.clase)
    }
    this.selectEspecificacion.set(nuevo)
  }

  private async loadCodigos(clase: number) {
    try {
      return await firstValueFrom(this.clasesGenericasService.findAllCodigosForPlanCuentas(clase))
    } catch {
      return []
    }
  }

  changeTitle(row: ClasesGenericas) {
    if (row.vchar) return 'Texto'
    if (row.vdate) return 'Fecha'
    if (row.ventero) return 'Entero'
    if (row.vreal) return 'Decimal'
    if (row.vstrg) return 'Texto'
    if (row.vtime) return 'Hora'
    if (row.vcodigo) return 'Codigo'
    return 'ND'
  }

  handleValoresClase(row: ClasesGenericas) {
    const campos = ['vchar', 'vdate', 'ventero', 'vreal', 'vstrg', 'vtime', 'vcodigo'];
    campos.forEach(campo => {
      row[campo] = this.validate(row[campo])
    })
    return row
  }

  validate(usecase: boolean | string) {
    if (typeof usecase == 'string') return usecase == 'S'
    return usecase
  }

  updateValor(campo: string, valor: any) {
    this.sender.update(data => ({ ...data, [campo]: valor }))
  }

  save(): void {
    const valido = this.validEspecificacion()
    if (!valido) {
      this.toast.error('Error', 'Debe ingresar un valor válido según la especificación.')
      return
    }
    this.modalService.close({
      accion: !this.isUpdate ? 1 : 2,
      sender: this.sender()
    })
  }

  back() {
    this.updateValor(this.getClase(this.selectEspecificacion()), null)
    this.selectEspecificacion.set(null)
  }
}
