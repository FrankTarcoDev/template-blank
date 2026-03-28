import { NgbModal } from "@ng-bootstrap/ng-bootstrap";
import { WritableSignal } from "@angular/core";
import { DetalleDocumentosCab } from "@shared/models/comercial-logistica/models-comercial-logistica.model";
import { configModal } from "ng-components-tsi";
import { MdAddEditItemComponent } from "../features/md-add-edit-item/features/md-add-edit-item.component";

export function addItemModalResult(modal: NgbModal, isOpen: WritableSignal<boolean>, init: (modal: any) => void, result: (data: any, close: () => void, ref?: MdAddEditItemComponent) => void, data?: DetalleDocumentosCab) {
  if (isOpen()) return
  const _modalRef = modal.open(MdAddEditItemComponent, configModal('lg'))
  const ref = _modalRef.componentInstance

  init(ref)

  if (data) ref.dataEdit = data
  isOpen.set(true)

  const close = () => {
    _modalRef.close()
    isOpen.set(false)
  }

  ref.emitirCerrar.subscribe(() => {
    _modalRef.close()
    isOpen.set(false)
  })

  ref.emitirData.subscribe((data) => {
    result(data, close ,ref)
  })

  _modalRef.result.then(
    (_result) => isOpen.set(false),
    () => isOpen.set(false)
  )
}