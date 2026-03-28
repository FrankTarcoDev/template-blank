import { WritableSignal } from "@angular/core"
import { UbigeoResponse } from "../models/ubigeo-response"

export function ubigeoResolver(dataModal: UbigeoResponse, data: WritableSignal<any[]>) {
    const { accion, departamento, provincia, distrito } = dataModal
    const nuevos = [
      {
        clase: 14,
        desclase: 'DEPARTAMENTO',
        codigo: departamento.codigo,
        descodigo: departamento.descri
      },
      {
        clase: 15,
        desclase: 'PROVINCIA',
        codigo: provincia.codigo,
        descodigo: provincia.descri
      },
      {
        clase: 16,
        desclase: 'DISTRITO',
        codigo: distrito.codigo,
        descodigo: distrito.descri
      }
    ]
    data.update(data => {
      if (accion == 1) {
        return [...data, ...nuevos]
      }
      if (accion == 2) {
        return data.map(item => {
          const update = nuevos.find(n => n.clase === item.clase)
          return update ? { ...item, ...update } : item
        })
      }
      return data
    })
  }