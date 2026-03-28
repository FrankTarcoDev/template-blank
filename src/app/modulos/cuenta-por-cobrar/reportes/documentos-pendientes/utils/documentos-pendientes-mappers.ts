import { DocumentosCancelacionRequest, DocumentosPendientesFechaRequest, DocumentosPendientesRequest } from "../model/documentos-pendientes-request";

export function createDataRequestDocumentosPendientes(sender: any, vendedorList: any[], sucursales: any[]): DocumentosPendientesRequest {
  const { codcli, codsuc, codven, tipDocs, codUbis, swincletdes, numint, factanti, grupoeco } = sender;
  const vendedorSelected = vendedorList.find(v => v.codven == codven);
  const codsucSelected = sucursales.find(s => s.codsuc == codsuc);
  return {
    codcli,
    tipDocs,
    codUbis,
    numint,
    grupoeco,
    swincletdes: swincletdes ? 'S' : 'N',
    factanti: factanti ? 'S' : 'N',
    codsuc: codsuc == -1 ? null : codsuc,
    codven: codven == -1 ? null : codven,
    codsucDesc: codsucSelected ? codsucSelected.sucursal : '',
    codvenDesc: vendedorSelected ? vendedorSelected.descven : '',
  };
}

export function createDataRequestDocumentosCancelados(sender: any): DocumentosCancelacionRequest {
  const { codcli, codven, codsuc, fdesde, fhasta, tipDocs: tipdocs, libros, orderby } = sender;
  return {
    codcli,
    codven: codven == -1 ? null : codven,
    codsuc: codsuc == -1 ? null : codsuc,
    fdesde,
    fhasta,
    tipdocs,
    libros,
    orderby
  };
}

export function createDataRequestDocumentosPendientesFecha(sender: any): DocumentosPendientesFechaRequest {
  const { codcli, tipDocs: tipdocs, fhasta, codUbis: codalms } = sender;
  return {
    codcli,
    tipdocs,
    fhasta,
    codalms
  };
}