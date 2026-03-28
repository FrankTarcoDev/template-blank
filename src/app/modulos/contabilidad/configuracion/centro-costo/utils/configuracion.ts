export const FORM_INFO_MANTENIMIENTO_CCOSTO_INPUTS = {
    CODIGO:    { title: 'Código',                   key: 'codigo',      type: 'buscar',         required: true,  len: 2   },
    SWSUBCCO:  { title: 'Subcentro de costos',      key: 'succcosto',   type: 'check',          required: false,  len: 2   },
    SWDESTIN:  { title: 'Destino',                  key: 'destino',     type: 'check',          required: false,  len: 20  },
    DESTIN:    { title: 'Destino',                  key: 'destin',      type: 'buscar',         required: false,  len: 20  }, // VARCHAR2(20)
    PRESUP01:  { title: 'Presupuesto en soles',     key: 'presup01',      type: 'decimal',      required: true },
    PRESUP02:  { title: 'Presupuesto en dólares',   key: 'presup02',      type: 'decimal',      required: true }, 
} as const;
