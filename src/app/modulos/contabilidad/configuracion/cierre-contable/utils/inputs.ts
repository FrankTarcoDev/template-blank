

export const FORM_MANTENIMIENTO_CIERRE_CONTABLE = {
    ORDEN:  { title: 'Orden',  key: 'orden', required: true, type:'number-integer' , len: 10 }, // VARCHAR2(10) por validar
    NOMBRE: { title: 'Nombre', key: 'nombre', required: true,  len: 100 }, // VARCHAR2(100) por validar
    CUENTA_DESTINO: { title: 'Cuenta destino', key: 'cuentades', required: true }, // VARCHAR2(20) por validar
} as const