import { ChangeDetectorRef, Component, EventEmitter, Input, Output, OnInit, OnDestroy, inject } from '@angular/core';
import { Gladiator } from '../../app/app';
import { Card } from '../card/card';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [Card, FormsModule],
  selector: 'app-arena',
  styleUrl: './arena.scss',
  templateUrl: './arena.html',
})
export class Arena implements OnInit, OnDestroy {
  @Input() gl1!: Gladiator;
  @Input() gl2!: Gladiator;
  @Input() isCeaser: { ID: number, die: boolean } | null = null;

  @Output() emiterArena = new EventEmitter<Balance>();

  public interval!: ReturnType<typeof setInterval>;

  public gl1Health!: number;
  public gl2Health!: number;

  public input!: boolean;

  private readonly ref = inject(ChangeDetectorRef);

  ngOnInit(): void{
    if(this.isCeaser){
      const winner = this.gl1.ID == this.isCeaser.ID ? this.gl1 : this.gl2;
      const loser = this.gl1.ID != this.isCeaser.ID ? this.gl1 : this.gl2;

      this.emiterArena.emit({ winner, loser, live: !this.isCeaser.die });
      return;
    }

    this.gl1Health = this.gl1.healthPoint;
    this.gl2Health = this.gl2.healthPoint;

    this.interval = setInterval(this.damage.bind(this), 1000);
  }

  private damage(): void{
    const gl1dmg = Math.floor(Math.random() * this.gl1.damage) + 1;
    const gl2dmg = Math.floor(Math.random() * this.gl1.damage) + 1;

    this.gl1.healthPoint -= gl2dmg;
    this.gl2.healthPoint -= gl1dmg;

    this.gl1Health = this.gl1.healthPoint;
    this.gl2Health = this.gl2.healthPoint;

    if(this.gl1.healthPoint <= 0){
      clearInterval(this.interval);
      this.gl1.healthPoint = 0;
      this.gl1Health = 0;

      setTimeout(() => {this.returning(this.gl2, this.gl1)}, 5000);
    }

    if(this.gl2.healthPoint <= 0){
      clearInterval(this.interval);
      this.gl2.healthPoint = 0;
      this.gl2Health = 0;

      setTimeout(() => {this.returning(this.gl1, this.gl2)}, 5000);
    }

    this.ref.markForCheck();
    this.ref.detectChanges();
  }

  public returning(winner: Gladiator, loser: Gladiator): void{
    this.emiterArena.emit({winner, loser, live: !this.input});
  }

  ngOnDestroy(): void{
    clearInterval(this.interval);
  }
}

export interface Balance {
  winner: Gladiator | null;
  loser: Gladiator | null;
  live: boolean;
}