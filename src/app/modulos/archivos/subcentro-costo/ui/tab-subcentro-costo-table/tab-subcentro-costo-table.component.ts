import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, input, model } from '@angular/core';
import { AlertConfirmationService, AlertErrorService, ButtonComponent, configModal, handleErrorsApi, handleModal, handleSuccessApi, TABLE_EVENTS, TableAdvanceComponent, ToastService } from 'ng-components-tsi';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ClasesSubcentroCosto } from '@archivos/subcentro-costo/models/subcentro-costo-response.model';
import { SubcentroCostoDetalleService } from '@archivos/subcentro-costo/data-access/subcentro-costo-detalle.service';
import { dataTableClaseSubcentroCostos } from '@archivos/subcentro-costo/utils/datatable';
import { MdRegisterClasesComponent } from '@archivos/shared/features/md-register-clases/md-register-clases.component';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { MdRegisterUbigeoComponent } from '@archivos/shared/features/md-register-ubigeo/md-register-ubigeo.component';

@Component({
  selector: 'app-tab-subcentro-costo-table',
  imports: [ButtonComponent, TableAdvanceComponent],
  templateUrl: './tab-subcentro-costo-table.component.html',
  providers: [DecimalPipe]
})

export class TabSubcentroCostoTableComponent {

  private subcentroCostoDetalleService = inject(SubcentroCostoDetalleService)

  private readonly modalService = inject(NgbModal)
  private readonly alertConfirmationService = inject(AlertConfirmationService)
  private readonly alertErrorService = inject(AlertErrorService)
  private readonly toast = inject(ToastService)

  data = model<any[]>([])

  tipcli = input<string>(null)
  codcli = input<string>(null)

  tableHeader = dataTableClaseSubcentroCostos

  ubigeoCompleto = computed(() => {
    const data = this.data() ?? []
    return [14, 15, 16].every(clase =>
      data.some(item => item.clase == clase)
    )
  })

  openRegister(type: string) {
    if (type == 'clases') {
      this.openClases()
    } else if (type == 'ubigeo') {
      this.openUbigeo()
    }
  }

  rowEvent({ usecase, data }: { usecase: TABLE_EVENTS, data: any }) {
    if (usecase == TABLE_EVENTS.RIGHT_CLICK) {
      this.openUpdate(data)
    }
  }

  openUpdate(data: ClasesSubcentroCosto) {
    if (![14, 15, 16].includes(data.clase)) {
      this.openClases(data)
    } else {
      this.openUbigeo(data)
    }
  }

  openClases(data?: ClasesSubcentroCosto) {
    const clases: string[] = this.data().map(item => item.clase?.toString())
    const modalRef = this.modalService.open(MdRegisterClasesComponent, configModal('md'))
    modalRef.componentInstance.type = ARCHIVOS_TYPE.SUBCENTRO
    modalRef.componentInstance.tipcli = this.tipcli()
    modalRef.componentInstance.clasesList = clases
    if (data) {
      modalRef.componentInstance.type = ARCHIVOS_TYPE.SUBCENTRO
      modalRef.componentInstance.isUpdate = true
      modalRef.componentInstance.sender.clase = data.clase
      modalRef.componentInstance.clase.set(data.clase)
      modalRef.componentInstance.sender.codigo = data.codigo
    }
    handleModal(modalRef, (result) => this.processClase(result))
  }

  openUbigeo(data?: ClasesSubcentroCosto) {
    const modalRef = this.modalService.open(MdRegisterUbigeoComponent, configModal('md'))
    if (data) {
      modalRef.componentInstance.isUpdate = true
      const lista = this.data()
      const departamento = lista.find(x => x.clase == 14).codigo || null
      const provincia = lista.find(x => x.clase == 15).codigo || null
      const distrito = lista.find(x => x.clase == 16).codigo || null
      modalRef.componentInstance.departamento.set(departamento)
      modalRef.componentInstance.provincia.set(provincia)
      modalRef.componentInstance.distrito.set(distrito)
    }
    handleModal(modalRef, (result) => this.processUbigeo(result))
  }

  processClase(dataModal: any) {
    const { accion, sender } = dataModal
    this.data.update(data => {
      if (accion == 1) {
        return [...data, sender]
      }
      return data.map(item =>
        item['clase'] == sender['clase'] ? { ...sender } : item
      )
    })
  }

  processUbigeo(dataModal: any) {
    const { accion, departamento, provincia, distrito } = dataModal
    const nuevos = [
      {
        clase: 14,
        desclase: 'DEPARTAMENTO',
        codigo: departamento.codigo,
        descodigo: departamento.descri
      },
      {
        clase: 15,
        desclase: 'PROVINCIA',
        codigo: provincia.codigo,
        descodigo: provincia.descri
      },
      {
        clase: 16,
        desclase: 'DISTRITO',
        codigo: distrito.codigo,
        descodigo: distrito.descri
      }
    ]
    this.data.update(data => {
      if (accion == 1) {
        return [...data, ...nuevos]
      }
      if (accion == 2) {
        return data.map(item => {
          const update = nuevos.find(n => n.clase === item.clase)
          return update ? { ...item, ...update } : item
        })
      }
      return data
    })
  }

  async delete(codigo: string | number) {
    if ([14, 15, 16].includes(+codigo)) {
      this.deleteUbigeo()
      return
    }
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Está seguro de eliminar el <b>item - ${codigo}</b>?`,
      showTextarea: false
    })
    if (motivo) {
      this.subcentroCostoDetalleService.deleteClase(this.tipcli(), this.codcli(), codigo.toString()).subscribe({
        next: () => {
          handleSuccessApi(this.toast, () => null, `Se eliminó el item - ${codigo} correctamente.`)
          this.data.update(data => data.filter(item => item['clase'] != codigo))
        },
        error: (err: any) => { handleErrorsApi(err, this.alertErrorService) }
      })
    }
  }

  async deleteUbigeo() {
    const motivo = await this.alertConfirmationService.mostrarModalConfirmacion({
      texto: `¿Deseas eliminar el ubigeo completo (Departamento, Provincia y Distrito)?`,
      showTextarea: false
    })
    if (!motivo) return

    const clasesUbigeo = [14, 15, 16]

    const deleteClase = (clase: number) =>
      this.subcentroCostoDetalleService
        .deleteClase(this.tipcli(), this.codcli(), clase.toString())

    const secuencialDelete = async () => {
      for (const clase of clasesUbigeo) {
        await new Promise<void>((resolve, reject) => {
          deleteClase(clase).subscribe({
            next: () => {
              this.data.update(data => data.filter(x => x.clase != clase))
              resolve()
            },
            error: err => reject(err)
          })
        })
      }
    }
    try {
      await secuencialDelete()
      handleSuccessApi(this.toast, () => null, `Se eliminó el ubigeo completo correctamente.`)
    } catch (err) {
      handleErrorsApi(err, this.alertErrorService)
    }
  }
}
