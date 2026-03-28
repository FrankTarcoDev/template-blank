import { InputConfig } from "ng-components-tsi";
import { allMesesWithApertura } from "shared-tsi";

export const configInputsLibroContablePeriodo: InputConfig[] = [
    {
        label: 'Mes',
        fieldname: 'mes',
        wlabel: 120,
        maxlen: 2,
        modelo:'doble',
        lista: allMesesWithApertura.map(m => ({...m, descri: m.codigo == 0 ? `ENERO_${m.descri.toUpperCase()}_APERTURA` :  `${m.descri.toUpperCase()}_APERTURA`})),
        keyCodigo: 'codigo',
        keyDescri: 'descri',
        disabled: true,
        withTodos: false,
        class: 'col-md-12 mb-1'
    },

    {
        label: 'Secuencia',
        fieldname: 'secuencia',
        fieldname2: 'swacti',
        type: 'input-switch',
        disabled: false,
        required: true,
        wlabel: 120,
        maxlen: 3,
        class: 'col-md-12 col-lg-8 mb-1'
    },

]

