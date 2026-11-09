import { ChangeDetectorRef, Component, EventEmitter, Input, Output, OnInit, OnDestroy, inject } from '@angular/core';
import { Gladiator } from '../../app/app';

@Component({
  imports: [],
  selector: 'app-card',
  styleUrl: './card.scss',
  templateUrl: './card.html',
})
export class Card implements OnInit, OnDestroy {
  @Input() gladiator!: Gladiator;
  @Input() gladiatorHealth!: number;
  @Input() inArena!: boolean;
  @Input() maxMatch!: number;

  @Output() emiterCard = new EventEmitter<{glad: Gladiator}>();

  public interval!: ReturnType<typeof setInterval>;

  private readonly ref = inject(ChangeDetectorRef);

  ngOnInit(): void{
    this.gladiatorHealth = this.gladiator.healthPoint;

    this.interval = setInterval(() => {
      if(this.inArena) return;

      this.gladiator.healthPoint += 1;
      this.gladiatorHealth = this.gladiator.healthPoint;
      this.ref.detectChanges();
    }, 1000);

    this.ref.detectChanges();
  }

  public change(): void{
    if(!this.inArena) this.gladiator.healthPoint += 0;
    else this.gladiator.healthPoint += 5;

    this.gladiatorHealth = this.gladiator.healthPoint;
    
    this.emiterCard.emit({glad: this.gladiator});

    this.ref.detectChanges();
  }

  public getClass(): string{
    if(this.inArena) return "red";
    if(this.gladiator.healthPoint < 5) return "anim";
    if(this.gladiator.match == this.maxMatch && this.gladiator.match != 0 && !this.inArena) return "yellow"

    return "normal"
  }

  asd(event: KeyboardEvent){
    console.log(event);
  }

  ngOnDestroy(): void{
    clearInterval(this.interval);
  }
}