export const createMessageAccount = (indexFallido: number, itemFallido: any, err: any) => 
` <div style="font-size: 1.1rem">
                <strong>Error en la contabilización N° ${indexFallido + 1}:</strong>
                El documento <strong>${itemFallido.tipo}-${itemFallido.docume}</strong>
                no puede ser contabilizado.<br>
                <b>Motivo:</b>
                ${err.error}
            </div>`