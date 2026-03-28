
import { ConfigPath } from '../../../../shared/models/general/utils.interface'

export interface SunatServicePath {
  sendSunat: ConfigPath
  updateCdr: ConfigPath
  downloadXMLGeneralZip: ConfigPath
  downloadCDRGeneralZip: ConfigPath
  downloadXMLPercepcionZip: ConfigPath
  downloadCDRPercepcionZip: ConfigPath
  downloadXMLResumenDiarioZip: ConfigPath
  downloadCDRResumenDiarioZip: ConfigPath
  downloadXMLComunicacionBajaZip: ConfigPath
  downloadCDRComunicacionBajaZip: ConfigPath
  downloaAllZip: ConfigPath
}

export function buildSunatPaths(service: any, obtenerPath: any): SunatServicePath {
  const build = (method: string, title: string): ConfigPath => {
    const info = obtenerPath(service, method)
    return {
      TITLE: title,
      METHOD: info.method,
      PATH: info.path,
      SERVICE: 'sunatService',
    }
  }
  return {
    sendSunat: build('sendSunat', 'Enviar a SUNAT'),
    updateCdr: build('updateCdr', 'Actualizar CDR'),
    downloadXMLGeneralZip: build('downloadXMLGeneralZip', 'Descargar XML General'),
    downloadCDRGeneralZip: build('downloadCDRGeneralZip', 'Descargar CDR General'),
    downloadXMLPercepcionZip: build('downloadXMLPercepcionZip', 'Descargar XML Percepción'),
    downloadCDRPercepcionZip: build('downloadCDRPercepcionZip', 'Descargar CDR Percepción'),
    downloadXMLResumenDiarioZip: build('downloadXMLResumenDiarioZip', 'Descargar XML Resumen Diario'),
    downloadCDRResumenDiarioZip: build('downloadCDRResumenDiarioZip', 'Descargar CDR Resumen Diario'),
    downloadXMLComunicacionBajaZip: build('downloadXMLComunicacionBajaZip', 'Descargar XML Comunicación Baja'),
    downloadCDRComunicacionBajaZip: build('downloadCDRComunicacionBajaZip', 'Descargar CDR Comunicación Baja'),
    downloaAllZip: build('downloaAllZip', 'Descargar Todo ZIP'),
  }
}

export interface ComprobantesReportServicePath {
  formatoAgrupadoGeneralPDF: ConfigPath
  formatoAgrupadoFacturaPDF: ConfigPath
  formatoAgrupadoBoletaPDF: ConfigPath
  formatoAgrupadoGuiaRemisionPDF: ConfigPath
}

export function buildComprobantesPaths(service: any, obtenerPath: any): ComprobantesReportServicePath {
  const build = (method: string, title: string): ConfigPath => {
    const info = obtenerPath(service, method)
    return {
      TITLE: title,
      METHOD: info.method,
      PATH: info.path,
      SERVICE: 'comprobantesReportService',
    }
  }
  return {
    formatoAgrupadoGeneralPDF: build('formatoAgrupadoGeneralPDF', 'PDF Agrupado General'),
    formatoAgrupadoFacturaPDF: build('formatoAgrupadoFacturaPDF', 'PDF Agrupado Factura'),
    formatoAgrupadoBoletaPDF: build('formatoAgrupadoBoletaPDF', 'PDF Agrupado Boleta'),
    formatoAgrupadoGuiaRemisionPDF: build('formatoAgrupadoGuiaRemisionPDF', 'PDF Agrupado Guía Remisión'),
  }
}