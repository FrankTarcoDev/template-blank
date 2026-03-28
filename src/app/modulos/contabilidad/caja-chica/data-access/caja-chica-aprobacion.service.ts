import { inject, Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { MdHistorialAprobacionComponent } from '../features/md-historial-aprobacion/md-historial-aprobacion.component';
import { CajaChicaManagerService } from './caja-chica-manager.service';
import { firstValueFrom } from 'rxjs';
import { validaArray } from 'shared-tsi';
import { AlertErrorService, configModal, handleErrorsApi } from 'ng-components-tsi';
import { CajaChicaService } from './caja-chica.service';
import { MdAprobarCajaChicaComponent } from '../features/md-aprobar-caja-chica/md-aprobar-caja-chica.component';

@Injectable({
  providedIn: 'root'
})
export class CajaChicaAprobacionService {

  private modalService = inject(NgbModal)
  private cajaChicaManager = inject(CajaChicaManagerService)
  private cajaChicaService = inject(CajaChicaService)
  private alertErrorService = inject(AlertErrorService)

  async openHistorialAprobacionModal(tipo: number, docume: number) {

    try {
      const result = await firstValueFrom(this.cajaChicaManager.findAllHistorial(tipo, docume))
      if (!validaArray(result)) {
        this.alertErrorService.mostrarModalError('No se encontraron registros de historial de aprobaciones.')
        return
      }
      const isRendicion = tipo == 605
      const title = isRendicion ? 'Rendición' : 'Caja chica'
      const titleModal = `Historial de aprobaciones ${title} N° ${tipo} ${docume}`
      const _modalRef = this.modalService.open(MdHistorialAprobacionComponent, configModal())

      _modalRef.componentInstance.dataList = result
      _modalRef.componentInstance.title = titleModal
      _modalRef.componentInstance.isRendicion.set(isRendicion)

    } catch (err) {
      handleErrorsApi(err, this.alertErrorService)
    }
  }

  async aprobarCajaChica(tipo: number, docume: number, onRefresh: () => void) {

    try {
      const result = await firstValueFrom(this.cajaChicaService.findByTipoAndDocume(tipo, docume))

      const { cabecera, detalle } = result

      if (!validaArray(detalle)) {
        this.alertErrorService.mostrarModalError('No hay documentos disponibles para aprobar.')
        return
      }

      const title = tipo == 605 ? 'Rendición' : 'Caja chica'
      const titleModal = `Aprobacion de ${title} N° ${tipo} - ${docume}`
      const _modalRef = this.modalService.open(MdAprobarCajaChicaComponent, configModal())
      _modalRef.componentInstance.dataList = detalle
      _modalRef.componentInstance.header = cabecera
      _modalRef.componentInstance.title = titleModal

      _modalRef.result.then(result => {
        if (result) {
          onRefresh()
        }
      }, () => { })

    } catch (err) {
      handleErrorsApi(err, this.alertErrorService)
    }

  }

}
