import { NgTemplateOutlet } from '@angular/common';
import { Component, computed, effect, inject, linkedSignal, model, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { SharedComercialLogisticaService } from '@shared/data-access/comercial-logistica/shared-comercial-logistica.service';
import { DetalleDocumentoService } from '@shared/data-access/detalle-documento/detalle-documento.service';
import { DocumentoResponse } from '@shared/models/detalle-documento/documento-response.model';
import { DobleInputBuscarComponent } from '@shared/ui/forms/inputs/doble-input-buscar/doble-input-buscar.component';
import { TIPO_DOCUMENTO } from '@shared/utils/general/constantes';
import { ButtonComponent, ToastService } from 'ng-components-tsi';
import { of } from 'rxjs';
import { TransportistaModal } from '../../../md-add-edit-transportista/models/transportista-modal';
import { ModalsComercialLogisticaService } from '@shared/modals/comercial-logistica/data-access/modals-comercial-logistica.service';
import { SesionService } from 'core-tsi';
import { InputComponent } from '@shared/utils/general/input/input.component';

@Component({
  selector: 'app-tab-informacion-editable',
  imports: [ButtonComponent,DobleInputBuscarComponent,InputComponent,NgTemplateOutlet],
  templateUrl: './tab-informacion-editable.component.html',
  styleUrl: './tab-informacion-editable.component.scss'
})
export class TabInformacionEditableComponent {
  wlabel = 150
  private readonly sharedComercialLogisticaService = inject(SharedComercialLogisticaService)
  private readonly detalleDocumentoService = inject(DetalleDocumentoService)
  private readonly modalsComercialLogisticaService = inject(ModalsComercialLogisticaService)
  private readonly sesion = inject(SesionService)
  private readonly toast = inject(ToastService)
  documento =  model<DocumentoResponse>()
  TIPO_DOCUMENTO = TIPO_DOCUMENTO
  rxRecursos = rxResource({
    loader: () => {
      const tipdoc = this.documento().tipdoc
      return this.sharedComercialLogisticaService.findAllRecursosByTipoDoc(tipdoc, false,3)
    }
  })
  recursosList = computed<any>(() => this.rxRecursos.value() ?? [])
  rxInfoEditable = rxResource({
    loader: () => {
      const { tipdoc, numint } = this.documento() ?? {}
      return tipdoc != TIPO_DOCUMENTO.GUIA_REMISION
        ? of(this.documento())
        : this.detalleDocumentoService.getByIdLite(numint!)
    }
  })
  dataEditable = linkedSignal<any>(() => {
    const value = this.rxInfoEditable.value();
    return value ? this.mapData(value) : null;
  });
  rxDirecciones = rxResource({
    loader: () => {
      const codcli = this.documento().codcli
      return codcli ? this.detalleDocumentoService.getDireccionesByCliente(codcli) : of([])
    }
  })
  direccionesList = computed(() => this.rxDirecciones.value() ?? [])
  inventariosList = this.sesion.getInventarios()
  
  tipinvdes = signal<number>(1)
  canViewAlmacenDestino = computed(() => {
    const recursos = this.recursosList();
    return recursos.motivos.some( motivo => motivo.codmot == this.documento().codmot && motivo.clase06AlmDestino)
  });
  almacenesDestinoList = computed(() => !this.tipinvdes() ? [] : this.sesion.getAlmacenes().filter(item => item.tipinv == this.tipinvdes()))
  codTra1 = linkedSignal(() => this.dataEditable()?.codigotransportista1 ?? '')
  disabledBotonTransportista = computed(() => {
    const recursos = this.recursosList();
    const transportistas = recursos.transportistas;
    const codTra1 = this.codTra1();
    return !transportistas.find(tra => tra.codtra == codTra1)?.modificaendoc
  })
  constructor(){
    effect(() => {
      const dataEditable = this.dataEditable();
      if(dataEditable && dataEditable.almacenDestino){
        const almacenDestino = dataEditable.almacenDestino;
        const inventario = this.inventariosList.find((inv: any) => inv.codalm == almacenDestino);
        if(inventario){
          this.tipinvdes.set(inventario.tipinv);
        }
      }
    })
  }
  mapData(res: any) {
    return {
      codigotransportista1: res.codigotransportista1,
      codigotransportista2: res.codigotransportista2,
      destransportista1: res.destransportista1,
      destransportista2: res.destransportista2,
      disabledTransportista1: !!res.codigotransportista1,
      disabledTransportista2: !!res.codigotransportista2,
      codigovehiculo: res.codigovehiculo,
      disabledVehiculo: !!res.codigovehiculo,
      desvehiculo: res.desvehiculo,
      pesnet: this.documento().pesnet,
      direccionEnvio: res.direccionEnvio,
      almacenDestino: res.almacenDestino,
      disabledDireccionEnvio: !!res.direccionEnvio,
      bultos: this.documento().bultos,
      transportista: res.transportista,
      ordenCompra: res.ordenCompra

    }
  }
 updateDirecEnvio(value: string, field: string) {
    const data = this.dataEditable();
    if (!data) return;

    this.dataEditable.set({
      ...data,
      direccionEnvio: {
        ...data.direccionEnvio,
        [field]: value
      }
    });
  }
  openTransportista() {
    this.modalsComercialLogisticaService.openTransportista(this.dataEditable().transportista, (result) => this.handleTransportista(result))
  }
  handleTransportista(data: TransportistaModal) {
      this.dataEditable.update(update => ({ ...update, transportista: data }))
  }
  onActualizarDatosTransportista(){
    const data = this.dataEditable();
    const sender = {
      numint: this.documento().numint,
      codigotransportista1: data.codigotransportista1,
      codigotransportista2: data.codigotransportista2,
      transportista: data.transportista,
      codigovehiculo: data.codigovehiculo,
      direccionEnvio: data.direccionEnvio,
      almacenDestino: data.almacenDestino
    }
    this.detalleDocumentoService.updateDireccEnvioTransportista(sender).subscribe({
      next: (res) => {
        this.toast.success('Éxito', res.message)
      },
      error: (err) => this.toast.error('Error', err.error)
    })
  }
  onActualizarPesoYBultos(){
     const data = this.dataEditable();
     const sender = {
      numint: this.documento().numint,
      peso: data.pesnet,
      bultos: data.bultos
     }
     this.detalleDocumentoService.updatePesoYBultos(sender).subscribe({
      next: (res) => {
        this.toast.success('Éxito', res.message)
      },
      error: (err) => this.toast.error('Error', err.error)
    })
  }
  updateOrdenCompra(value: any, field: string) {
    const data = this.dataEditable();
    if (!data) return;
    this.dataEditable.set({
      ...data,
      ordenCompra: {
        ...data.ordenCompra,
        [field]: value
      }
    });
  }
  onActualizarOrdenCompra(){
    const data = this.dataEditable();
    this.detalleDocumentoService.updateOrdenCompra(data.ordenCompra).subscribe({
      next: (res) => {
        this.toast.success('Éxito', res.message)
      },
      error: (err) => this.toast.error('Error', err.error)
    })
  }
}
