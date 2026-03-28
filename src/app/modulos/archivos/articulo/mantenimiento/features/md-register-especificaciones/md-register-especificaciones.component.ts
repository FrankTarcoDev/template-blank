import { Component, computed, inject, signal } from '@angular/core';
import { ClaseCabecera } from '@shared/models/general/recursos.model';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { InputClaseComponent, MdGenericoComponent, TableSimpleComponent, ToastService } from 'ng-components-tsi';
import { obtenerTipoClases, validarVacioAndNull } from 'shared-tsi';
import { EspecificacionArticulo, EspecificacionConfig } from '../../models/articulo.model';
import { dataTableSelectEspecificacion } from '../../utils/datatable';

@Component({
  selector: 'app-md-register-especificaciones',
  imports: [MdGenericoComponent, TableSimpleComponent, InputClaseComponent],
  templateUrl: './md-register-especificaciones.component.html'
})

export class MdRegisterEspecificacionesComponent {

  private readonly activeModal = inject(NgbActiveModal)
  private readonly toast = inject(ToastService)

  isUpdate: boolean = false

  title = computed(() => `${this.isUpdate ? 'Modificar' : 'Nueva'} especificación`)

  sender = signal<EspecificacionArticulo>({
    vchar: null,
    vdate: null,
    ventero: null,
    vreal: null,
    vstrg: null,
    vtime: null
  })

  codigosAsignados: number[] = []
  selectEspecificacion = signal<EspecificacionConfig>(null)
  haveEspecificacion = computed(() => this.selectEspecificacion() ? true : false)

  dataList: EspecificacionConfig[] = []
  tableHeader = dataTableSelectEspecificacion

  validEspecificacion = computed(() => {
    const esp = this.selectEspecificacion()
    if (!esp) return false
    if (!validarVacioAndNull(this.sender()[this.getClase(esp)])) return false
    return true
  })

  ngOnInit(): void {
    if (this.isUpdate) {
      const codesp = this.dataList.find(item => item.codigo == this.sender().codesp)
      if (codesp) {
        this.selectEspecificacion.set(codesp)
      }
    } else {
      this.dataList = this.dataList.filter(item => !this.codigosAsignados.includes(item.codigo))
    }
  }

  getClase(data: ClaseCabecera): string {
    return obtenerTipoClases(data)
  }

  changeEspecificacion(row: EspecificacionConfig) {
    this.sender.update(data => ({ ...data, codesp: row.codigo, descri: row.descri }))
    this.selectEspecificacion.set(row)
  }

  changeTitle(row: EspecificacionConfig) {
    if (row.vchar) return 'Texto'
    if (row.vdate) return 'Fecha'
    if (row.ventero) return 'Entero'
    if (row.vreal) return 'Decimal'
    if (row.vstrg) return 'Texto'
    if (row.vtime) return 'Hora'
    return 'ND'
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
    this.activeModal.close({
      accion: !this.isUpdate ? 1 : 2,
      sender: this.sender()
    })
  }

  back() {
    this.updateValor(this.getClase(this.selectEspecificacion()), null)
    this.selectEspecificacion.set(null)
  }
}