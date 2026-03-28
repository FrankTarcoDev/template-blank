import { TableData } from "ng-components-tsi";

export const datatableTProyectos: TableData[] = [
    { caption: 'Código', fieldname: 'codigo' },
    { caption: 'Descripción', fieldname: 'descri' },
    { caption: 'F. Inicio', fieldname: 'finicio', tipo: 'fecha' },
    { caption: 'F. Fin', fieldname: 'ffin', tipo: 'fecha' },
    { caption: 'Presupuesto S/.', fieldname: 'presup01', tipo: 'decimal' },
    { caption: 'Presupuesto US$', fieldname: 'presup02', tipo: 'decimal' },
    { caption: 'Situacion', fieldname: 'dessituac' }
]