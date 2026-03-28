import { ConfigPath } from "../../../../shared/models/general/utils.interface";

export interface CotizacionServicePath {
    findAll: ConfigPath
    findByNumint: ConfigPath
    save: ConfigPath
    update: ConfigPath
}

export interface CotizacionManagerServicePath {
    calcular: ConfigPath
    aprobar: ConfigPath
    visar: ConfigPath
    rechazar: ConfigPath
    anular: ConfigPath
    enviarCorreo: ConfigPath
}

export interface CotizacionReportServicePath {
    printEstandarPDF: ConfigPath
    printDescuentosPDF: ConfigPath
    printTicketPDF: ConfigPath
    printMargenUtilidadPDF: ConfigPath
    downloadCotizacionesExcel: ConfigPath
    downloadFormatoCotizacionDetalleExcel: ConfigPath
}

export interface CotizacionServicePaths {
    cotizacionService: CotizacionServicePath
    cotizacionManagerService: CotizacionManagerServicePath
    cotizacionReportService: CotizacionReportServicePath
}

export function buildCotizacionPaths(services: {
    cotizacionService: any,
    cotizacionManagerService: any,
    cotizacionReportService: any
}, obtenerPath: any): CotizacionServicePaths {

    const build = (service: any, method: string, title: string, serviceName: string): ConfigPath => {
        const info = obtenerPath(service, method)
        return {
            TITLE: title,
            METHOD: info.method,
            PATH: info.path,
            SERVICE: serviceName,
        }
    }

    return {
        cotizacionService: {
            findAll: build(services.cotizacionService, 'findAll', 'Buscar cotizaciones', 'cotizacionService'),
            findByNumint: build(services.cotizacionService, 'findByNumint', 'Obtener cotización', 'cotizacionService'),
            save: build(services.cotizacionService, 'save', 'Registrar cotización', 'cotizacionService'),
            update: build(services.cotizacionService, 'update', 'Actualizar cotización', 'cotizacionService'),
        },

        cotizacionManagerService: {
            calcular: build(services.cotizacionManagerService, 'calcular', 'Calcular', 'cotizacionManagerService'),
            aprobar: build(services.cotizacionManagerService, 'aprobar', 'Aprobar', 'cotizacionManagerService'),
            visar: build(services.cotizacionManagerService, 'visar', 'Visar', 'cotizacionManagerService'),
            rechazar: build(services.cotizacionManagerService, 'rechazar', 'Rechazar', 'cotizacionManagerService'),
            anular: build(services.cotizacionManagerService, 'anular', 'Anular', 'cotizacionManagerService'),
            enviarCorreo: build(services.cotizacionManagerService, 'enviarCorreo', 'Enviar correo', 'cotizacionManagerService'),
        },

        cotizacionReportService: {
            printEstandarPDF: build(services.cotizacionReportService, 'printEstandarPDF', 'Imprimir estándar', 'cotizacionReportService'),
            printDescuentosPDF: build(services.cotizacionReportService, 'printDescuentosPDF', 'Imprimir descuentos', 'cotizacionReportService'),
            printTicketPDF: build(services.cotizacionReportService, 'printTicketPDF', 'Imprimir ticket', 'cotizacionReportService'),
            printMargenUtilidadPDF: build(services.cotizacionReportService, 'printMargenUtilidadPDF', 'Imprimir margen utilidad', 'cotizacionReportService'),
            downloadCotizacionesExcel: build(services.cotizacionReportService, 'downloadCotizacionesExcel', 'Descargar Excel', 'cotizacionReportService'),
            downloadFormatoCotizacionDetalleExcel: build(services.cotizacionReportService, 'downloadFormatoCotizacionDetalleExcel', 'Descargar formato detalle', 'cotizacionReportService'),
        }
    }
}
