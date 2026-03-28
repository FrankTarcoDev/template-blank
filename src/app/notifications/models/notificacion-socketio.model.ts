export class NotificacionSocketIO{

    tipnot?: number;
    id?: number;
    titulo?: string;
    mensaje?: string;
    numintref?: number;
    visto?: boolean;
    situac?: string;
    docRefSituacda?: string;
    docRefSituac?: string;
    docRefSituacDescri?: string;
    docRefFemisi?: string;
    fecha?:string;
    fcreac?: string;
    eliminarId?:number;
    eliminarNumint?:number;

}

export class MarkReadNotificacion{
    notificaciones: number[]
}