import { Component } from '@angular/core';
import { CronometroComponent } from './components/cronometro/cronometro.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CronometroComponent],
  template: '<app-cronometro></app-cronometro>'
})
export class AppComponent {}