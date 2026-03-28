export interface Usuario{
    id_cia : number;
    coduser: string;
    nombres: string;
    cargo: string;
    clave: string;
    nuevaclave: string;
    ruc: string;
    codsuc: number;
    atributos: number;
    fexpira : string;
    fcreac: string;
    factua: string;
    comentario: string;
    impeti : number;
    activo : boolean;
    usuari : string;
    numcaja : number;
    propiedad : any;
    email?:any;
    swacti?:any;
    rolId?:number;
    confirmarNuevaClave?:string;
    themes?: string;
}