import { reiniciarIndices } from "@shared/modulos/comercial-logistica/utils/funciones";
import { ToastService } from "ng-components-tsi";

export function updateSaldo(
  row: any,
  detalleRelacion: any,
  detalleCabecera: any,
) {
  let totalPrecioVenta = 0;
  let totalSaldo = 0;

  detalleRelacion.update((list) =>
    list.map((item) => {
      let updatedItem = item;
      if (item.positi == row.positi) {
        const precioVenta = Number(item.precioUnitario) * Number(row.saldo);

        updatedItem = {
          ...item,
          precioVenta,
          swacti_final: item.cantid_ori == row.saldo,
          swacti: item.cantid_ori == row.saldo ? 1 : item.swacti,
        };
      }

      if (
        updatedItem.numint == row.numint &&
        updatedItem.numite == row.numite
      ) {
        totalPrecioVenta += Number(updatedItem.precioVenta ?? 0);
        totalSaldo += Number(updatedItem.saldo ?? 0);
      }

      return updatedItem;
    }),
  );

  detalleCabecera.update((list) =>
    list.map((item) => {
      if (item.numint == row.numint && item.numite == row.numite) {
        return {
          ...item,
          preven: totalPrecioVenta,
          totGuia: totalSaldo,
          diferencia: totalSaldo - Number(item.cantid),
        };
      }
      return item;
    }),
  );
}
export function updateNumite(row: any, detalleRelacion: any, detalleCabecera: any, toast: ToastService) {
    const existeItemData = detalleCabecera().some(item => item.numint == row.numint && item.numite == row.numite);
    if(!existeItemData) {
      toast.error('Error','El Item.Rel no existe');
    }

    let totalPrecioVenta = 0;
    let totalSaldo = 0;

    detalleRelacion().forEach(({ precioVenta, saldo }) => {
      totalPrecioVenta += Number(precioVenta ?? 0);
      totalSaldo += Number(saldo ?? 0);
    });

    detalleCabecera.update(list =>
      list.map(item => {
        const existe =  detalleRelacion().some(d =>
          d.numint == item.numint && d.numite == item.numite
        );

        if (existe) {
          return {
            ...item,
            preven: totalPrecioVenta,
            totGuia: totalSaldo
          };
        }

        return item;
      })
    );
  }

 export function deleteDetalle(deleteItems: any, detalleRelacion: any, detalleCabecera: any) {
      const toDelete = new Set(deleteItems());
      const detalleRelacionAEliminar = detalleRelacion().filter((_item, index) => toDelete.has(index));
  
      let totalPrecioVenta = 0;
      let totalSaldo = 0;
      detalleRelacionAEliminar.forEach(({ precioVenta, saldo }) => {
        totalPrecioVenta += Number(precioVenta ?? 0);
        totalSaldo += Number(saldo ?? 0);
      });
      detalleCabecera.update(list =>
        list.map(item => {
          const existe = detalleRelacionAEliminar.some(d =>
            d.numint == item.numint && d.numite == item.numite
          );
          if (existe) {
            const nuevoPreven = Number(item.preven ?? 0) - totalPrecioVenta;
            const nuevoTotGuia = Number(item.totGuia) - totalSaldo;
            return {
              ...item,
              preven: nuevoPreven,
              totGuia: nuevoTotGuia,
              diferencia: nuevoTotGuia - Number(item.cantid)
            };
          }
          return item;
        })
      );
      detalleRelacion.update((olddata) => {
        const newData = olddata.filter((_item, index) => {
          if (toDelete.has(index)) return false
          return true
        })
        reiniciarIndices(newData)
        return newData
      });
  
      deleteItems.set([]);
  
}
