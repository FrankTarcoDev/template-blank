import { ToastService, validaPeriodo, validarSituacion } from "ng-components-tsi";
import { ConsultaCxp } from "../models/consulta-cxp";

export function validaConsulta(data: ConsultaCxp, toast: ToastService): boolean {
    const { periodo, situac } = data

    if (!validarSituacion(toast, situac)) return false
    if (!validaPeriodo(toast, periodo)) return false

    return true
}

export function asignarDeestado(mes: number): string {
    const estados: { [key: number]: string } = {
        0: "No generado",
        1: "Generado",
        2: "Aceptado",
        3: "Rechazado"
    };

    return estados[mes] || "Estado desconocido";
}

export function asignarDesmes(mes: number): string {
  const meses = [
    "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
    "Julio", "Agosto", "Setiembre", "Octubre", "Noviembre", "Diciembre"
  ];

  return meses[mes - 1] || "Mes desconocido";
}