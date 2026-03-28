import { InputConfig } from "ng-components-tsi";
import { proveedorClaseArticuloList } from "@proveedor/utils/constantes";

export const FORM_CLASE_ARTICULO: InputConfig[] = [

        {
            label: 'Clase',
            fieldname: 'clase',
            wlabel: 120,
            required: true,
            lista: proveedorClaseArticuloList,
            keyCodigo: 'clase',
            keyDescri: 'descri',
            withTodos: false,
            class: 'mb-1',
            type: 'select'
            // NUMBER en DDL, no requiere maxlen
        },
        {
            label: 'Código',
            fieldname: 'codigo',
            fieldname2: 'situac',
            disabled: false,
            required: true,
            wlabel: 120,
            maxlen: 20,
            class: 'mb-1',
            type: 'input-switch'
            // CODIGO VARCHAR2(20)
        },
        {
            label: 'Descripción',
            fieldname: 'descri',
            wlabel: 120,
            maxlen: 100,
            class: 'mb-1'
            // DESCRI VARCHAR2(100)
        },
        {
            label: 'Abreviatura',
            fieldname: 'abrevi',
            wlabel: 120,
            maxlen: 10,
            class: 'mb-1'
            // ABREVI VARCHAR2(10)
        }
    
]
