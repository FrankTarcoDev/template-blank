import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { AlertConfirmationService } from "ng-components-tsi";

export function validarArticulosInactivos(
    detalle: DetalleDocumentosCab[],
    alertConfirmation: AlertConfirmationService
): void {
    const articulosInactivos = detalle.filter(item => item.situacart == 'N').map(item => item.desart);
    if (articulosInactivos.length > 0) {
        let mensaje = '';

        if (articulosInactivos.length == 1) {
          mensaje = `El artículo ${articulosInactivos[0]} se encuentra inactivo`;
        } else {
          const listaFormateada = articulosInactivos.slice(0, -1).join(', ') + ' y ' + articulosInactivos.slice(-1);
          mensaje = `Los artículos ${listaFormateada} se encuentran inactivos`;
        }
        alertConfirmation.mostrarModalConfirmacion({texto: mensaje, showTextarea: false, mostrarCancelar: false});
    }
}