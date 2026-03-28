import { Component, computed, ElementRef, inject, input, model, output, signal, Signal, ViewChild } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { catchError, Observable, of } from 'rxjs';
import { DocumentosAdjuntosService } from '@shared/data-access/documentos-adjuntos.service';
import { DescargasService } from '@shared/data-access/descargas.service';
import { AdjuntoResponse } from '@shared/models/adjuntos/adjunto-response.model';
import { AdjuntoRequest } from '@shared/models/adjuntos/adjunto-request.model';
import { datatableAdjunto } from '@shared/utils/ayuda-global/datatable';
import { AlertService, ButtonComponent, DropdownMenuComponent, DropdownOption, HeaderComponent, TableAdvanceComponent, ToastService, InputComponent, AlertaComponent, TableUltimateComponent, handleResource, FormateadorService, TableAdvanceOptimizadaComponent, AlertConfirmationService } from 'ng-components-tsi';
import { adjuntoBuilders, fileTypes, ItemGenerico, validaArray, validarVacioAndNull } from 'shared-tsi';
import { mapBase64ToFile } from '@shared/utils/general/valida-adjunto';
import { NgClass } from '@angular/common';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { CategoriaAdjunto } from '@shared/models/adjuntos/categoria-adjunto.model';

@Component({
  selector: 'app-md-documentos-adjuntos',
  imports: [NgClass, ButtonComponent, HeaderComponent, DropdownMenuComponent, AlertaComponent, InputComponent, TableAdvanceOptimizadaComponent],
  templateUrl: './md-documentos-adjuntos.component.html',
  animations: [fadeInOut]
})

export class MdDocumentosAdjuntosComponent {

  private adjuntoService = inject(DocumentosAdjuntosService)
  private alertService = inject(AlertService)
  private toast = inject(ToastService)
  private descargasService = inject(DescargasService)
  private readonly alertConfirm = inject(AlertConfirmationService)
  categoria = signal<number>(-1)
  //documentos_cab
  tipdoc = model<number>()
  numint = model<number>()

  //compr010
  tipo = model<number>()
  docu = model<number>()

  //planilla
  libro = model<string>()
  periodo = model<number>()
  mes = model<number>()
  asiento = model<number>()

  // cliente
  tipcli = model<string>()
  codcli = model<string>()

  // articulo
  tipinv = model<number>()
  codart = model<string>()

  typeAdjunto = model<"documentos_cab" | "compr010" | "cxc" | "cxp" | "cliente" | "articulo">('documentos_cab')

  isModal = input<boolean>(true)
  isConsult = input<boolean>(false)

  // lstCategorias = CATEGORIAS_LIST
  rxCategorias = handleResource(() => this.adjuntoService.findAllCategorias(this.tipdoc()), this.tipdoc)
  lstCategorias = computed(() => this.resolverCategorias(this.rxCategorias.value()))
  haveCategorias = computed(() => this.lstCategorias().length > 0)

  allowedExtensions = Object.keys(fileTypes)
    .map(ext => ext.toUpperCase())
    .join(', ')
  textAlerta = `Solo se pueden visualizar archivos con las siguientes extensiones: <b>${this.allowedExtensions}</b>`

  llamadasApi: Record<string, () => Observable<AdjuntoResponse[]>> = {
    "documentos_cab": () => this.adjuntoService.findAllByTipDocAndNumint(this.tipdoc(), this.numint()),
    "compr010": () => this.adjuntoService.findAllByTipoAndDocu(this.tipo(), this.docu()),
    "cxc": () => this.adjuntoService.findAllByPlanilla(this.libro(), this.periodo(), this.mes(), this.asiento()),
    "cxp": () => this.adjuntoService.findAllByPlanilla(this.libro(), this.periodo(), this.mes(), this.asiento(), true),
    "cliente": () => this.adjuntoService.findAllByCodcli(this.codcli(), this.tipcli()),
    "articulo": () => this.adjuntoService.findAllByCodart(this.tipinv(), this.codart())
  }

  eliminarApi = {
    "documentos_cab": (id: number) => this.adjuntoService.deleteAdjuntoDocumentoCab(id, this.tipdoc(), this.numint()),
    "compr010": (id: number) => this.adjuntoService.deleteAdjuntoCompr010(id, this.tipo(), this.docu()),
    "cxc": (id: number) => this.adjuntoService.deleteAdjuntoPlanilla(id, this.libro(), this.periodo(), this.mes(), this.asiento()),
    "cxp": (id: number) => this.adjuntoService.deleteAdjuntoPlanilla(id, this.libro(), this.periodo(), this.mes(), this.asiento(), true),
    "cliente": (id: number) => this.adjuntoService.deleteAdjuntoCliente(id, this.codcli(), this.tipcli()),
    "articulo": (id: number) => this.adjuntoService.deleteAdjuntoArticulo(id, this.tipinv(), this.codart())
  }

  descargarApi = {
    "documentos_cab": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoCab(id, this.tipdoc(), this.numint(), nombre),
    "compr010": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoCompr010(id, this.tipo(), this.docu(), nombre),
    "cxc": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoPlanilla(id, this.libro(), this.periodo(), this.mes(), this.asiento(), false, nombre),
    "cxp": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoPlanilla(id, this.libro(), this.periodo(), this.mes(), this.asiento(), true, nombre),
    "cliente": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoCliente(id, this.codcli(), this.tipcli(), nombre),
    "articulo": (id: number, nombre?: string) => this.descargasService.manejarAdjuntoArticulo(id, this.tipinv(), this.codart(), nombre)
  }

  guardarApi = {
    "documentos_cab": (data: AdjuntoRequest) => this.adjuntoService.saveDocumentosCab(data),
    "compr010": (data: AdjuntoRequest) => this.adjuntoService.saveCompr010(data),
    "cxc": (data: AdjuntoRequest) => this.adjuntoService.savePlanilla(data),
    "cxp": (data: AdjuntoRequest) => this.adjuntoService.savePlanilla(data, true),
    "cliente": (data: AdjuntoRequest) => this.adjuntoService.saveCliente(data),
    "articulo": (data: AdjuntoRequest) => this.adjuntoService.saveArticulo(data)
  }

  senderAdjunto: AdjuntoRequest = { codcat: -1 }

  header = datatableAdjunto

  emitirCerrar = output<void>()

  emitirUpload = output<void>()

  rxAdjuntoList = rxResource({
    loader: () => this.llamadasApi[this.typeAdjunto()]().pipe(
      catchError(err => {
        if (this.isModal()) {
          this.toast.warning('Advertencia', 'No se encontraron resultados.')
        }
        return of([])
      })
    )
  })

  dataList = computed(() => this.rxAdjuntoList.value() ?? [])

  listCategoria = computed(() => {
    const categoria = this.categoria()
    if(!validarVacioAndNull(categoria) || categoria == -1) return this.dataList()
    return this.dataList().filter(item => item.codcat == categoria)
  })

  haveData = computed(() => this.dataList().length > 0)

  resolverCategorias (data: CategoriaAdjunto[]): ItemGenerico[] {
    if(!validaArray(data)) return []
    return data.map(item => ({codigo: item.codtip, descri: item.destip}))
  }

  opcionesDropdown(row: AdjuntoResponse): DropdownOption[] {
    return [
      {
        icon: 'eliminar',
        text: 'Eliminar',
        action: () => this.eliminar(row.id)
      },
      {
        icon: 'subir',
        text: 'Descargar',
        action: () => this.descargar(row)
      },
      {
        icon: 'ver',
        text: 'Ver',
        condition: this.validarVer(row.formato),
        action: () => this.ver(row)
      }
    ]
  }

  eliminar(id: number) {
    this.eliminarApi[this.typeAdjunto()](id).subscribe({
      next: () => {
        this.toast.success('Éxito', 'Se eliminó correctamente el archivo.')
        this.rxAdjuntoList.reload()
        if (this.isModal()) {
          this.emitirUpload.emit()
        }
      },
      error: (err) => {
        this.alertService.showErrorAlert(err.error)
      }
    })
  }

  descargar(data: AdjuntoResponse) {
    this.descargarApi[this.typeAdjunto()](data.id, data.nombre)
  }
  ver(data: AdjuntoResponse) {
    this.descargarApi[this.typeAdjunto()](data.id)
  }

  validarVer = (formato: string) => {
    return Object.values(fileTypes).includes(formato)
  }

  saveAdjunto(data: AdjuntoRequest) {
    const sender: AdjuntoRequest = { ...data, codcat: Math.max(0, data.codcat ?? 0) }
    this.guardarApi[this.typeAdjunto()](sender).subscribe({
      next: () => {
        this.senderAdjunto = {}
        // this.fileInput.nativeElement.value = '';
        this.toast.success('Éxito', 'Se registró correctamente el archivo.')
        this.rxAdjuntoList.reload()
        if (this.isModal()) {
          this.emitirUpload.emit()
        }
      },
      error: (err) => {
        this.alertService.showErrorAlert(err.error)
      }
    })
  }

  async subirArchivo(event: File) {
    let categoria = -1
    if(this.haveCategorias()) {
      const confirm = await this.openConfirm(event.name)
      if(!validarVacioAndNull(confirm)) return
      categoria = confirm
    }
    
    mapBase64ToFile(event).then(archivo => {
      if (!archivo) {
        return
      }
      const buildAdjunto = adjuntoBuilders[this.typeAdjunto()]
      if (buildAdjunto) {
        this.senderAdjunto = buildAdjunto(this, archivo)
        this.senderAdjunto.codcat = categoria
        this.saveAdjunto(this.senderAdjunto)
      } else {
        this.alertService.showErrorAlert('Tipo de adjunto no soportado.')
      }
    }).catch(err => {
      if (err.message == 'FILE_TOO_LARGE') {
        this.alertService.showErrorAlert('El archivo no puede pesar más de 10MB.')
      }
    })
  }

  private staticCategorias: ItemGenerico[] = [
    { codigo: -1, descri: 'Seleccione una categoria' },
    { codigo: 0, descri: 'Otros' }
  ]

  async openConfirm(name:string) {
    const html = `<div style='color: black; font-weight: 400; font-size: 16px;'>
              <b>Seleccione una categoría para el archivo</b>
              <p class="border text-start fs-7 fw-5 py-3 px-2"> ${name} </p>
            </div>`
    const options = [...this.staticCategorias, ...this.lstCategorias()]
    return await this.alertConfirm.mostrarModalConfirmacion({ select: true, texto: html, opciones: options, showTextarea: false, selectedOption:0, showLabel: false})
  }
}
