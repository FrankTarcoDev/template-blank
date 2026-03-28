import { HttpClient } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { NotificacionResponse } from '../layouts/models/notificacion-response.model';
import { ToastService } from 'ng-components-tsi';


@Injectable({
  providedIn: 'root'
})
export class NotificacionService {

  private http = inject(HttpClient)
  private toastService =inject(ToastService)

  public contador = signal<number>(0)
  public notificacionList = signal<NotificacionResponse[]>([])

  // constructor(){
  //   this.getNotificaciones(this.recursosService.getCodUser()).subscribe({
  //     next:(res)=> {
  //       this.notificacionList.set(res)
  //       console.log("Res", res)
  //     }
  //   })
  // }

  connect(userId:string) {
    const eventSource = new EventSource(`http://localhost:8080/api/v1/notificaciones/stream/${userId}`);
    eventSource.addEventListener('INIT', (event: any) => {
      console.log('✅ Conexión establecida:', event.data);
    });

    eventSource.addEventListener('notification', (event: any) => {
      this.contador.update(cont => cont++)
      const data:NotificacionResponse = JSON.parse(event.data);
      this.notificacionList.update(noti => [...noti,data])
      this.toastService.webpush("Sistema de notificaciones", data.mensaje, "Ver mas información")
    });

    eventSource.onerror = (error) => {
      console.error('❌ Error en el servicio de notificaciones:', error);
      eventSource.close();
    };
    return () => {
      eventSource.close();
    };
  }

  logout_conexion(coduser:string):Observable<any>{
    return this.http.post(`http://localhost:8080/api/v1/notificaciones/logout/${coduser}`, null)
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
