import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AlertErrorService, ButtonComponent, configModal, handleModal, MdGenericoComponent, InputComponent, handleErrorsApi } from 'ng-components-tsi';
import { ClienteService } from '@cliente/mantenimiento/data-access/cliente.service';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { to } from 'shared-tsi';
import { firstValueFrom } from 'rxjs';
import { fadeInOut } from '@directive/animaciones/fade-animation';
import { ClienteManagerService } from '@archivos/cliente-proveedor-shared/data-access/cliente-manager.service';
import { mapClienteToImportSunat } from '@archivos/cliente-proveedor-shared/helper/mapClienteToImportSunat';

const mapTitle = {
  [ARCHIVOS_TYPE.CLIENTE]: 'Cliente',
  [ARCHIVOS_TYPE.PROVEEDOR]: 'Proveedor'
}

@Component({
  selector: 'app-md-fast-register-cliente',
  imports: [InputComponent],
  templateUrl: './md-fast-register-cliente.component.html',
  styleUrl: './md-fast-register-cliente.component.scss',
  animations:[fadeInOut]
})
export class MdFastRegisterClienteComponent {
  private readonly manager = inject(ClienteManagerService)
  private readonly service = inject(ClienteService)
  private readonly activeModal = inject(NgbActiveModal)
  private readonly alertError = inject(AlertErrorService)

  toggle = signal(false)
  

  type = signal<ARCHIVOS_TYPE>(ARCHIVOS_TYPE.PROVEEDOR)
  title = computed(() => mapTitle[this.type()] )

  codigo: string = '4823382'
  newCodigo: string = '4823382'
  razonc: string = 'Grupo TSI S.A.C.'

  changeToggle = () => {
    this.toggle.update(value => !value)
    this.newCodigo = this.codigo
  }

  async fetchImport (usecase: 1 | 2) { // 1: RUC, 2: DNI
    const value = this.toggle() ? this.newCodigo : this.codigo
    const api = usecase == 1 ? this.manager.importRUCSunat(value) : this.manager.importDNISunat(value)
    const [error, result] = await to(firstValueFrom(api))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return null
    }
    return result
  }

  onImport = async (usecase: 1 | 2) => {
    const result = await this.fetchImport(usecase)
    if (!result) return
    const cliente = mapClienteToImportSunat(result, usecase)
    const [error] = await to(firstValueFrom(this.service.save(this.type(),cliente)))
    if (error) {
      handleErrorsApi(error, this.alertError)
      return
    }
    this.activeModal.close(cliente)
  }

  close = () => this.activeModal.close()
}
