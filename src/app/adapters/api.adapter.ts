import { Observable } from "rxjs";

export const fetchAndSet = <T>(observable: Observable<T>, setter: (data: T) => void) => {
    observable.subscribe({
      next: (res) => setter(res),
      error: (err) => console.error("Error en la petición:", err),
    });
  };