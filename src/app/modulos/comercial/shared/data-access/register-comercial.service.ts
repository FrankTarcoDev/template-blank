import { inject, Injectable, WritableSignal } from '@angular/core';
import { SharedComercialService } from './shared-comercial.service';
import { DetalleDocumento } from '@shared/models/detalle-documento/documento-response.model';
import { SesionService } from 'core-tsi';
import { DecimalPipe } from '@angular/common';
import { DetalleDocumentosCab } from '@shared/models/comercial-logistica/models-comercial-logistica.model';
import { cleanNumber, insertarArrayEnPenultimo, validaArray } from 'shared-tsi';
import { ToastService } from 'ng-components-tsi';
import { generarMaterialOfModal } from '@shared/modulos/comercial-logistica/helper/genera-item-modal';
import { createMockMaterial } from '@shared/modulos/comercial-logistica/utils/mock-data';
import { calcularTotal, formatearCamposDecimales, reiniciarIndices } from '@shared/modulos/comercial-logistica/utils/funciones';

@Injectable({
  providedIn: 'root',
})
export class RegisterComercialService {
  private sharedComercialService = inject(SharedComercialService);
  private sesion = inject(SesionService);
  private decimalPipe = inject(DecimalPipe);
  private toast = inject(ToastService);

  importarMaterialesEstandar(
    selectedRow: WritableSignal<DetalleDocumentosCab>,
    detalle: WritableSignal<DetalleDocumentosCab[]>,
    factores: { pipeCantidad: string; pipePrecio: string },
  ) {
    const { tipinv, codart, codClase, cantid, piezas, largo, clases } =
      selectedRow();

    this.sharedComercialService
      .findMaterialesEstandar({
        tipinvpro: tipinv,
        codartpro: codart,
        codclase: codClase,
        cantidori: cleanNumber(cantid),
        piezasori: cleanNumber(piezas),
        largoori: cleanNumber(largo),
        clases: JSON.stringify(clases),
      })
      .subscribe({
        next: (res) => {
          if (!validaArray(res)) {
            this.toast.warning(
              '',
              'No hay materiales estandar preestablecidos.',
            );
            return;
          }
          const materialesProcesados = res.map((item) => {
            const materialData = {
              ...item,
              tipinv: item.tipinvstd,
              codart: item.codartstd,
              desart: item.desartstd,
              coduni: item.codund,
              canti: item.cantid,
              codalm: this.sesion.getAlmacenDefecto(),
            };
            return generarMaterialOfModal(
              materialData,
              selectedRow(),
              this.decimalPipe,
              factores.pipeCantidad,
            );
          });
          const currentItem = selectedRow();
          const currentMaterials = currentItem.materiales || [];
          let newList = insertarArrayEnPenultimo(
            currentMaterials,
            materialesProcesados,
          ).filter((m) => !m.desart?.includes('Clic para ingresar articulo..'));
          newList.push(createMockMaterial());
          reiniciarIndices(newList);
          detalle.update((old) =>
            old.map((item) =>
              item.positi == currentItem.positi
                ? { ...item, materiales: newList }
                : item,
            ),
          );
          if (selectedRow()?.positi == currentItem.positi) {
            selectedRow.set({ ...currentItem, materiales: newList });
          }
        },
        error: () =>
          this.toast.error('Error', 'No se encontraron materiales estándar.'),
      });
  }
  handleCambioMasivoPrecios(
    data: DetalleDocumentosCab,
    detalle: WritableSignal<DetalleDocumentosCab[]>,
    factores: { pipeCantidad: string; pipePrecio: string },
  ) {
    detalle.update((items) => {
      const newItems = items.map((item) =>
        item.tipinv == data.tipinv && item.codart == data.codart
          ? {
              ...item,
              preuni: data.preuni,
              pordes1: data.pordes1,
              pordes2: data.pordes2,
              pordes3: data.pordes3,
              pordes4: data.pordes4,
              total: calcularTotal(
                item.cantid,
                data.preuni,
                item.pordes1,
                item.pordes2,
                item.pordes3,
                item.pordes4,
              ),
            }
          : item,
      );
      return formatearCamposDecimales(
        newItems,
        this.decimalPipe,
        factores.pipeCantidad,
        factores.pipePrecio,
      );
    });
  }
}
