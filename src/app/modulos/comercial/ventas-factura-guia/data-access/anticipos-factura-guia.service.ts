import { inject, Injectable } from '@angular/core';
import { VentasFacturaGuiaService } from './ventas-factura-guia.service';
import { AlertErrorService, AlertService } from 'ng-components-tsi';
import { getFirstItem, insertarArrayEnPenultimo, sumarValores, validaArray } from 'shared-tsi';
import { formatearCamposDecimales, reiniciarIndices } from '@shared/modulos/comercial-logistica/utils/funciones';
import { SesionService } from 'core-tsi';
import { DecimalPipe } from '@angular/common';
import { generarItemOfAnticipoGenerado } from '@shared/utils/general/genera-item-anticipo';
import { ArticuloService } from '@archivos/articulo/mantenimiento/data-access/articulo.service';

@Injectable({
  providedIn: 'root'
})
export class AnticiposFacturaGuiaService {
  private articuloService = inject(ArticuloService);
  private ventasFacturaGuiaService = inject(VentasFacturaGuiaService);
  private alertErrorService = inject(AlertErrorService);
  private sesion = inject(SesionService);
  private decimalPipe = inject(DecimalPipe);

  detalleAnticiposApi({
    crearDataSend,
    dataSender,
    detalleAnticipos,
    aCuenta,
    haveRelacion,
    detalle,
    decimalPipe,
    factores,
    detalleSize,
    generarItemDetalleOfAnticipo
  }) {
    const data = crearDataSend();
    this.ventasFacturaGuiaService.getAnticipos(data, dataSender().tipdoc).subscribe({
      next: (res) => {
        if (validaArray(res)) {
          aCuenta.update(last => last + sumarValores(detalleAnticipos, 'importe', false));
          haveRelacion.set(true);
          const dataAnticipo = res.map(item =>
            generarItemDetalleOfAnticipo(item, decimalPipe, factores.pipeCantidad, factores.pipePrecio, detalleSize())
          );
          detalle.update((olddata) => {
            let newData = insertarArrayEnPenultimo(olddata, dataAnticipo);
            newData = formatearCamposDecimales(newData, decimalPipe, factores.pipeCantidad, factores.pipePrecio);
            reiniciarIndices(newData);
            return newData;
          });
        }
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error);
      }
    });
  }
  generarItemAnticipo(codmon: string, factores: any, detalleSize: number, setDetalle: (item: any[]) => void) {
    this.articuloService.findAnticiposByMoneda(codmon).subscribe({
      next: (res) => {
        const almacen = getFirstItem(this.sesion.getAlmacenes());
        const codalm = almacen ? almacen.codalm : null;
        const item = generarItemOfAnticipoGenerado(
          res,
          this.decimalPipe,
          factores.pipeCantidad,
          factores.pipePrecio,
          detalleSize,
          codalm
        );
        setDetalle([item]);
      },
      error: (err) => {
        this.alertErrorService.mostrarModalError(err.error);
      }
    });
  }
}
