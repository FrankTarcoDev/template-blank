import { ToastService, validarObligatorio } from "ng-components-tsi";
import { Transportista } from "@transportista/models/transportista.model";

export function validateTransportista(sender: Transportista, inputs: any, toast: ToastService): boolean {
    const listConfiguracion = Object.values(inputs).filter((item: any) => item.required)
    if (!validarObligatorio(sender, listConfiguracion, toast)) return false

    const esTransportePublico = sender.modalidad == 1
    const esTransportePrivado = sender.modalidad == 2
    const permiteModificacion = sender.modificaendoc

    if (permiteModificacion) return true

    const reglas = {
        publico: [
            { valor: sender.razonc, mensaje: 'El campo razón social es requerido.' },
            { valor: sender.ruc, mensaje: 'El campo RUC es requerido.' }
        ],
        privado: [
            { valor: sender.placa, mensaje: 'El campo placa de vehículo es requerido.' },
            { valor: sender.chofer, mensaje: 'El campo nombres del chofer es requerido.' },
            { valor: sender.chofer_apell, mensaje: 'El campo apellidos del chofer es requerido.' },
            { valor: sender.chofer_tident, mensaje: 'El campo tipo de identidad del chofer es requerido.' },
            { valor: sender.chofer_dident, mensaje: 'El campo documento de identidad del chofer es requerido.' },
            { valor: sender.licencia, mensaje: 'El campo licencia de conducir es requerido.' }
        ]
    }

    const validaciones = esTransportePublico ? reglas.publico : esTransportePrivado ? reglas.privado : []

    const tieneError = validaciones.some(v => {
        if (!v.valor) {
            toast.error('', v.mensaje)
            return true
        }
        return false
    })

    if (tieneError) return false
    return true
}
