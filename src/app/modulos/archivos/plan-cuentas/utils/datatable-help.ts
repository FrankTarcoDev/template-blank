import { TableData } from "ng-components-tsi";

export const datatableHelpPlanCuentas = (selectedUnique: boolean): TableData[] => {
    const unique:TableData[] = selectedUnique ? [ {caption: '', fieldname: '', tipo:'radio-input', event:true} ] : []
    return [
        ...unique,
        { caption: 'Cuenta', fieldname: 'cuenta'},
        { caption: 'Descripción', fieldname: 'nombre'},
        { caption: 'D/H', fieldname: 'dh' },
        { caption: 'Imputable', fieldname: 'imputa', tipo:'cell-render'},
        { caption: 'Cod. Análisis', fieldname: 'codtana' },
        { caption: 'Destino Auto.', fieldname: 'destino', tipo:'cell-render'},
        { caption: 'Dest. Debe', fieldname: 'destid'},
        { caption: 'Dest. Haber', fieldname: 'destih'}
    ]
}