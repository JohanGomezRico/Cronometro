import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CronometroService {

  // Este es el Observable Frío que crea el flujo de tiempo
  getReloj(): Observable<number> {
    return new Observable<number>(subscriber => {
      let count = 0;
      const intervalId = setInterval(() => {
        subscriber.next(count);
        count++;
      }, 1000);

      // Limpieza automática al desuscribirse
      return () => {
        clearInterval(intervalId);
      };
    });
  }
}