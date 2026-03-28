import { inject, Injectable, signal, WritableSignal } from '@angular/core';
import { ARCHIVOS_TYPE } from '@archivos/shared/utils/constantes-mantenimientos';
import { ClienteService } from '@archivos/cliente/mantenimiento/data-access/cliente.service';
import { HeaderDataSender } from '@shared/modulos/comercial-logistica/models/datasender';
import { showError, ToastService } from 'ng-components-tsi';

@Injectable({
  providedIn: 'any'
})

export class ReferenciaContableLogisticaStoreService {

  private clienteService = inject(ClienteService)
  
  readonly sedesList = signal<any[]>([])
  readonly disabledSede = signal(true)

  loadReferenciaContable(sender: WritableSignal<HeaderDataSender>, toast: ToastService, hasDataDocumento: boolean = false): void {
    if (sender().referenciaContable?.codcli) {
      if (hasDataDocumento) {
        this.clienteService.findClienteByCodigo(ARCHIVOS_TYPE.CLIENTE, sender().referenciaContable?.codcli).subscribe({
          next: (res: any) => {
            const { direccionesenvio, razonc } = res
            this.sedesList.set((direccionesenvio ?? []))
            this.disabledSede.set(false)
            this.handleSede(sender, razonc)
          }, error: () => showError(toast, 'Error al obtener cliente en referencia contable.')
        })
      }
    }
  }

  loadFromCliente(data: any): void {
    this.sedesList.set((data.direccionesenvio ?? []))
    this.disabledSede.set(false)
  }

  handleSede(sender: WritableSignal<HeaderDataSender>, razonc: string = null): void {
    const sedesList = this.sedesList() ?? []
    if (sedesList.length > 0) {
      const codenvActual = sender().referenciaContable?.codenv
      const direccion = sedesList.find(d => d.codenv == codenvActual)
      sender.update(olddata => ({
        ...olddata,
        referenciaContable: {
          ...olddata.referenciaContable,
          direc: direccion?.direc1 ?? '',
          ...(razonc && { descli: razonc })
        }
      }))
    }
  }

  cleanDataReferencia(sender: WritableSignal<HeaderDataSender>): void {
    sender.update(item => ({ ...item, referenciaContable: { ...item.referenciaContable, codcli: null, descli: null, codenv: null, desenv: null, direc: null } }))
    this.disabledSede.set(true)
    this.sedesList.set([])
  }
}