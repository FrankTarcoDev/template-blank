export class UpdateOperacionesBancarias {
    id_cia?: number;
    b_concepto?: string;
    b_cuenta?: string;
    b_dh?: string;
    b_fecha?: string;
    b_mes?: number;
    b_numite?: number;
    b_periodo?: number;
    b_numero?: string;
    m_libro?: string;
    swchkconcilia?: string;
    m_asiento?: number;
    swchkautomatica?: string;

}

export class OperacionesBancarias extends UpdateOperacionesBancarias{
    b_importe?: number;
    b_debe?:number;
    b_haber?:number;
    m_cuenta?: string;
    m_periodo?: number;
    m_mes?: number;
    m_item?: number;
    m_sitem?: number;
    fcreac?: string;
    factua?: string;
    usuari?: string | null;
    numite?:number;
    selected?:boolean;
    selected_auto?:boolean;
}