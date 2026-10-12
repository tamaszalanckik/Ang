import { ChangeDetectorRef, Component, Input, SimpleChange } from '@angular/core';
import { UpperCasePipe, DatePipe, CurrencyPipe, DecimalPipe, NgStyle } from "@angular/common";

@Component({
  imports: [UpperCasePipe, DatePipe, CurrencyPipe, DecimalPipe, NgStyle],
  selector: 'app-robot',
  styleUrl: './robot.scss',
  templateUrl: './robot.html',
})
export class Robot {
  @Input() feedCount!: number;

  public name: string = "r2-d2";
  public birth: Date = new Date();
  public price: number = 25 * Math.pow(10, 6);
  public energyLevel: number = 100;

  public interval!: ReturnType<typeof setInterval>;

  constructor(private ref: ChangeDetectorRef){
  }

  ngOnInit(): void{
    this.interval = setInterval(this.change.bind(this), 1000);
  }

  private change(): void{
    if(this.energyLevel == 0) return;

    this.energyLevel -= 5
    this.ref.markForCheck();
  }
  
  public bgColor(): string{
    return this.energyLevel < 20 ? "danger" : this.energyLevel < 50 ? "tired" : "happy"  
  }

  ngOnChanges(): void{
    this.energyLevel = this.energyLevel + 20 > 100 ? 100 : this.energyLevel + 20;
  }

  ngOnDestroy(): void{
    clearInterval(this.interval);
  }
}