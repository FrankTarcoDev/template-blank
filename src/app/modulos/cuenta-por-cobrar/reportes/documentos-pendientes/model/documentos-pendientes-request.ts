export interface DocumentosPendientesRequest {
  codcli: string;
  codsuc: number;
  codsucDesc: string;
  codven: number;
  codvenDesc: string;
  tipDocs: string;
  codUbis: string;
  swincletdes: string;
  numint: string;
  factanti: string;
  grupoeco: string;
}
export interface DocumentosCancelacionRequest {
  codcli: string;
  codven: number;
  codsuc: number;
  fdesde: string;
  fhasta: string;
  tipdocs: string;
  libros: string;
  orderby: number;
}
export interface DocumentosPendientesFechaRequest {
  fhasta: string;
  codcli: string;
  tipdocs: string;
  codalms: string;
}
