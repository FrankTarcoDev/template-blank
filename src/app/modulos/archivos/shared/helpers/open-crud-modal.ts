import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { WritableSignal } from "@angular/core";
import { insertDetalle, updateDetalle } from "../utils/functions";
import { configModal, ModalConfig } from "ng-components-tsi";

export function openCrudModal<T extends { activo?: any }>(config: ModalConfig<T>, modalService: NgbModal, dataList: WritableSignal<T[]>, transformaActivo: boolean = false) {
  const isUpdate = !!config.data

  const ref = modalService.open(config.component, configModal('md'))
  ref.componentInstance.isUpdate.set(isUpdate)
  const dataClone = { ...config.data }

  if (config.data) {
    if (transformaActivo) dataClone.activo = config.data.activo ? 'S' : 'N'
    ref.componentInstance.dataEdit = dataClone
  }
  if (config.init) config.init(ref.componentInstance)

  ref.result.then(item => {
    if (!item) return;
    if (transformaActivo) item.activo = item.activo == 'S'
    if (isUpdate) {
      updateDetalle(item, (i) => config.updatePredicate(i, item), dataList)
    } else {
      insertDetalle(item, dataList)
    }
  }, () => { })
}