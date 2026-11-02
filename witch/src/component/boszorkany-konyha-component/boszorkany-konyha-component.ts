import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Osszetevok } from '../../app/app';
import { UstbeDobas } from '../../directive/ustbeDobas/ustbe-dobas';
import { SzemmelVeres } from '../../directive/szemmelVeres/szemmel-veres';
import { TitkositoPipe } from '../../pipe/titkosito/titkosito-pipe';
import { VarazseroPipe } from '../../pipe/varazsero/varazsero-pipe';

@Component({
  imports: [UstbeDobas, SzemmelVeres, TitkositoPipe, VarazseroPipe],
  selector: 'app-boszorkany-konyha-component',
  styleUrl: './boszorkany-konyha-component.scss',
  templateUrl: './boszorkany-konyha-component.html',
})
export class BoszorkanyKonyhaComponent {
  @Input() item!: Osszetevok;

  @Output() emitter = new EventEmitter<{id: number}>();

  emit(): void{
    this.emitter.emit({id: this.item.id});
  }
}