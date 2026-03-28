import { ToastService, validaFecha, validarSituacion } from 'ng-components-tsi'
import { ComunicacionBajaResumenDiarioFiltro } from '../models/comunicacion-baja-resumen-diario-filtro.model'

export function validationConsultComunicacionBajaResumenDiario(
    toast: ToastService,
    sender: ComunicacionBajaResumenDiarioFiltro
): boolean {
    const { estado, fgdesde, fghasta, fedesde, fehasta, fgenTodos, femiTodos } = sender

    if (!validarSituacion(toast, estado)) return false
    if (!fgenTodos && !validaFecha(toast, fgdesde, fghasta, 'fecha generación desde', 'fecha generación hasta')) return false
    if (!femiTodos && !validaFecha(toast, fedesde, fehasta, 'fecha resumen desde', 'fecha resumen hasta')) return false

    return true
}
