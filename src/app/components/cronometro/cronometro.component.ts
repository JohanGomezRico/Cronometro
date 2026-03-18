import { Component, signal, inject, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { CronometroService } from '../../services/cronometro.service';

@Component({
  selector: 'app-cronometro',
  standalone: true,
  templateUrl: './cronometro.component.html',
  styleUrl: './cronometro.component.css'
})
export class CronometroComponent implements OnDestroy {
  private cronoService = inject(CronometroService);
  
  // Usamos Signal para que la vista se actualice sola
  contador = signal(0);
  private suscripcion?: Subscription;

  iniciar() {
    this.parar(); // Detenemos cualquier reloj previo
    this.suscripcion = this.cronoService.getReloj().subscribe({
      next: (valor) => this.contador.set(valor)
    });
  }

  parar() {
    this.suscripcion?.unsubscribe();
  }

  reiniciar() {
    this.parar();
    this.contador.set(0);
  }

  ngOnDestroy() {
    this.parar();
  }
} 