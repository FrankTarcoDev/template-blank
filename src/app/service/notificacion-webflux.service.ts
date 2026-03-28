import { HttpClient } from '@angular/common/http';
import { inject, Injectable, NgZone, signal } from '@angular/core';
import { catchError, EMPTY, empty, Observable, tap, throwError } from 'rxjs';
import { NotificacionResponse } from '../layouts/models/notificacion-response.model';
import { RecursosService } from '../shared/data-access/recursos.service';
import { ToastService } from 'ng-components-tsi';
import { SesionService } from 'core-tsi';


@Injectable({
  providedIn: 'root'
})
export class NotificacionWebFluxService {

  private http = inject(HttpClient)
  private toastService =inject(ToastService)
  private sesion = inject(SesionService)

  public contador = signal<number>(0)
  public notificacionList = signal<NotificacionResponse[]>([])
  private connectionStatus = signal<{ [userId: string]: boolean }>({});

  constructor(){
    this.getNotificaciones(this.sesion.getCodUser()).subscribe({
      next:(res)=> {
        this.notificacionList.set(res)
        console.log("Res", res)
      }
    })
  }

  connect(userId:string) {
    /* 
    const eventSource = new EventSource(`http://localhost:8080/api/v1/notificacion/webflux/stream-with-heartbeat/${userId}`);
    
    eventSource.onmessage = (event) => {
      if (event.data == 'heartbeat') {
        console.log('Heartbeat recibido');
        return;
      }
      console.log("Data recibida", event.data)
      const data:NotificacionResponse = JSON.parse(event.data);
      this.notificacionList.update(noti => [data,...noti])
      this.toastService.webpush("Sistema de notificaciones", data.mensaje, "Ver mas información")
    };
    
    eventSource.onopen = () => {
      this.connectionStatus.update(status => ({
        ...status,
        [userId]: true
      }));
    };

    eventSource.onerror = () => {
      this.connectionStatus.update(status => ({
        ...status,
        [userId]: false
      }));
      eventSource.close()
    };
*/
    // eventSource.addEventListener('INIT', (event: any) => {
    //   console.log('✅ Conexión establecida:', event.data);
    // });

    // eventSource.addEventListener('notification', (event: any) => {
    //   this.contador.update(cont => cont++)
    //   const data:NotificacionResponse = JSON.parse(event.data);
    //   this.notificacionList.update(noti => [...noti,data])
    //   this.toastService.webpush("Sistema de notificaciones", data.mensaje, "Ver mas información")
    // });

    // eventSource.onerror = (error) => {
    //   console.error('❌ Error en el servicio de notificaciones:', error);
    //   eventSource.close();
    // };
    // return () => {
    //   eventSource.close();
    // };
  }
  

  logout_conexion(coduser:string):Observable<any>{
   // return this.http.post(`http://localhost:8080/api/v1/notificaciones/logout/${coduser}`, null)
    return EMPTY
  }

  getNotificaciones(coduser:string):Observable<NotificacionResponse[]>{
    return this.http.get<NotificacionResponse[]>(`http://localhost:8080/api/v1/notificaciones/${coduser}`)
  }

  marcarNotificacion(sender:NotificacionResponse, idNotificacion:number){
    this.http.put(`http://localhost:8080/api/v1/notificaciones/${idNotificacion}`, sender).subscribe({
      next:()=> {
        this.notificacionList.update(noti => {
          return noti.filter(not => not.id != idNotificacion)
        })
      },
      error:()=> {
        this.toastService.error("Ocurrio un error", "No se pudo actualizar la notificación")
      }
    })
    
  }

}
