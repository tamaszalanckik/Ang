import { ChangeDetectorRef, Component, signal } from '@angular/core';
import { Card } from '../components/card/card';
import { Arena, Balance } from '../components/arena/arena';
import { FormsModule } from '@angular/forms';
import { NumberSymbol } from '@angular/common';

@Component({
  imports: [Card, Arena, FormsModule],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('colosseum');

  constructor(private ref: ChangeDetectorRef){}

  public gladiators: Gladiator[] = [
    {
      ID: 1,
      name: "Caesar",
      healthPoint: 100,
      damage: 20,
      match: 0
    },
    {
      ID: 2,
      name: "Caesar apja",
      healthPoint: 70,
      damage: 20,
      match: 0
    },
    {
      ID: 3,
      name: "Caesar anyja",
      healthPoint: 80,
      damage: 30,
      match: 0
    },
    {
      ID: 4,
      name: "Nem Caesar",
      healthPoint: 90,
      damage: 40,
      match: 0
    }
  ];

  public currentGlads: Gladiator[] = [];
  public count: number = 0;
  public input!: string;

  public fnc(obj: {glad: Gladiator}){
    if(this.currentGlads.find(g => g.ID == obj.glad.ID)) return;

    if(this.currentGlads.length <= 1) this.currentGlads.push(obj.glad);
    this.currentGlads[this.count % 2] = obj.glad;
    this.count++;

    this.ref.detectChanges();
  }

  public fnc2(r: Balance){
    if(r.loser == null || r.winner == null) return;

    const gl1 = r.winner;
    const gl2 = r.loser;

    if(!r.live){
      const a = this.gladiators.find(g => g.ID == gl2.ID);
      if(!a) return;

      this.gladiators.splice(this.gladiators.indexOf(a), 1);
    }

    const b = this.gladiators.find(g => g.ID == gl1.ID);
    if(!b) return;
    
    this.gladiators[this.gladiators.indexOf(b)] = {...gl1, match: gl1.match++ };

    this.currentGlads = [];
    
    this.ref.markForCheck();
    this.ref.detectChanges();

    const a = this.gladiators.find(g => g.ID == gl2.ID);
    if(!a) return;

    this.gladiators[this.gladiators.indexOf(a)] = {...gl2};
  }

  public genNewGlad(): void{
    const index = this.gladiators.length + 1;
    
    if(!this.input || this.input == "") return;
    
    const obj = {
      ID: index,
      name: this.input,
      healthPoint: 100,
      damage: Math.floor(Math.random() * 10) + 1,
      match: 0
    }
    
    this.gladiators.push(obj);
    this.input = "";
  }

  getMax(): number{
    let max = 0;

    let i = 0;
    while(i < this.gladiators.length){
      if(this.gladiators[i].match > max) max = this.gladiators[i].match;
      i++;
    }

    return max;
  }
}

export type Gladiator = {
  ID: number;
  name: string;
  healthPoint: number;
  damage: number;
  match: number;
}
