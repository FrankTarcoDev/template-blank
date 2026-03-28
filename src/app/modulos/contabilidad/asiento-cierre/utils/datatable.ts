import { TableData } from "ng-components-tsi";

export const datatableFactoresConfigurados: TableData[] = [
    { caption: 'ID', fieldname: 'codfac', swmobile:true },
    { caption: 'Descripción', fieldname: 'nomfac', swmobile:true },
    { caption: 'Vreal', fieldname: 'vreal', tipo:'decimal' , swmobile:true },
    { caption: 'Vstrg', fieldname: 'vstrg', swmobile:true },
    { caption: 'Vdate', fieldname: 'vdate', tipo: 'fecha', swmobile:true },
    { caption: 'Vtime', fieldname: 'vtime', swmobile:true },
    { caption: 'Ventero', fieldname: 'ventero' },
    { caption: 'Cuenta', fieldname: 'cuenta', swmobile:true },
    { caption: 'Activo', fieldname: 'activo', tipo:'cell-render' , swmobile:true },
    
]

export const datatableConfiguracionAsientoPersonalizado: TableData[] = [
    { caption: 'Orden', fieldname: 'orden', swmobile:true },
    { caption: 'Nombre', fieldname: 'nombre', swmobile:true },
    { caption: 'Cuenta destino', fieldname: 'cuentades', swmobile:true },
    
]