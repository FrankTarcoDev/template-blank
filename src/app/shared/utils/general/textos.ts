export const TEXTOS = {
    lenGlosa: 'En Comprobantes de Venta Electrónicos (CPE) la glosa no puede exceder los 500 caracteres, según disposiciones de SUNAT.',
    closeAlert: `Si cierra esta ventana, <b>perderá todos los cambios realizados</b>.
                ¿Desea continuar de todas formas?
                `
}

export function capitalize(text: string = ''): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}


export function generarHTMLAlerta(title?: string, value?: string) {

    return `<div class='fs-9'>¿Estas seguro de eliminar el ${title ?? 'registro'} ${value ? `<br> <b>${value}</b>` : ''}?</div>`

}

export const alertaConsultaReporte = `<div class="ps-2"><i class="fa fa-search"></i> La consulta muestra los 100 primeros registros. 
                                      <i class="fa fa-file"></i> Las exportaciones muestran los 10000 primeros registros.</div>`