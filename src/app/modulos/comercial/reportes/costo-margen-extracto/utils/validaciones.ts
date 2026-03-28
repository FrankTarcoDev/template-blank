export function validacionesEnComun(
  dataRequest: () => any,
  inventarios: () => any[],
  sucursales: () => any[],
  monedas: () => any[],
  clasesInventarios: () => any[],
  codigosClases01: () => any[],
  codigosClases02: () => any[],
  disabledCodigo01: () => boolean,
  disabledCodigo02: () => boolean
) {
  const codigo01TodosChecked = disabledCodigo01()
  const codigo02TodosChecked = disabledCodigo02()
  const conClaseSeleccionado = dataRequest().incclase === 'S'

  return [
    {
      value: dataRequest().fdesde,
      listName: 'desde',
      compareWith: dataRequest().fhasta,
      validationType: 'dateRange' as const
    },
    {
      list: inventarios(),
      value: dataRequest().tipinv,
      listName: 'tipo de inventario',
      key: 'tipinv'
    },
    {
      list: sucursales(),
      value: dataRequest().codsuc,
      listName: 'sucursal',
      key: 'codsuc'
    },
    {
      list: monedas(),
      value: dataRequest().codmon,
      listName: 'moneda',
      key: 'codmon'
    },
    ...(conClaseSeleccionado ? [
      {
        list: clasesInventarios(),
        value: dataRequest().clase01,
        listName: 'la primera clase',
        key: 'clase',
        rejectNoption: 'noption'
      },
      {
        list: codigosClases01(),
        value: dataRequest().codigo,
        listName: 'el primer código',
        key: 'codigo',
        rejectNoption: !codigo01TodosChecked ? 'noption' : null
      },
      {
        list: clasesInventarios(),
        value: dataRequest().clase02,
        listName: 'la segunda clase',
        key: 'clase',
        rejectNoption: 'noption'
      },
      {
        list: codigosClases02(),
        value: dataRequest().codigo02,
        listName: 'el segundo código',
        key: 'codigo',
        rejectNoption: !codigo02TodosChecked ? 'noption' : null
      }
    ] : [])
  ]
}