import { urlErp } from '@shared/utils/general/url';
import { apiEndpointPlanillaBancos, PlanillaBancoTipo } from './constantes';
const baseUrl = `${urlErp}/cuentas-por-cobrar`
export function resolveBaseUrl(usecase: PlanillaBancoTipo): string {
  return usecase == PlanillaBancoTipo.RENOVACION ? urlErp : baseUrl;
}
export function buildPath(
  usecase: PlanillaBancoTipo,
  extraPath?: string,
): string {
  const mainPath = apiEndpointPlanillaBancos(usecase);
  const base = resolveBaseUrl(usecase);
  return `${base}/${mainPath}${extraPath ? '/' + extraPath : ''}`;
}
