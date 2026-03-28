import { TableData } from "ng-components-tsi"

export const filtrarDatos = (filtro:string,headers:TableData[],data:any[]) => {
  const value = filtro.toLowerCase().trim()
  if (!value) {
    return data
  }
  const campos = headers.map(ta => ta.fieldname)
  const filtrado = data.filter(da =>
    campos.some(ca => da[ca]?.toString().toLowerCase().includes(value)))
  return filtrado
}

export const findDataByParam = (data:any[],filtro:string,val:string) => {

  const result = data.find(da => da[val] == filtro)

  return result ? result : ''
}