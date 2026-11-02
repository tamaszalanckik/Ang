import { ChangeDetectorRef, Component } from '@angular/core';
import { BoszorkanyKonyhaComponent } from '../component/boszorkany-konyha-component/boszorkany-konyha-component';

export interface Osszetevok{
  id: number;
  nev: string;
  varazsero: number;
  titkositott: boolean;
}

@Component({
  imports: [BoszorkanyKonyhaComponent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  private osszetevok!: Osszetevok[];
  private interval!: ReturnType<typeof setInterval>;
  private already: number[] = [];
  public count: number = 0;

  constructor(private ref: ChangeDetectorRef){
    console.log('1. Constructor: Üstelőkészítése...');
  }

  ngOnInit(){
    this.osszetevok = [
      { id: 1, nev: 'békaszem', varazsero: 25, titkositott: true },
      { id: 2, nev: 'denevérszárny', varazsero: 55, titkositott: true },
      { id: 3, nev: 'sárkányvér', varazsero: 92, titkositott: false },
      { id: 4, nev: 'mandragóragyökér', varazsero: 78, titkositott: true },
      { id: 5, nev: 'főnixpehely', varazsero: 88, titkositott: false },
      { id: 6, nev: 'pókláb', varazsero: 15, titkositott: false }
    ];

    this.interval = setInterval(() => {
      console.log("Blub-blub... az üst fortyog!")
    }, 1000);
  }

  plus(obj: {id: number}): void{
    const id = obj.id;
    if(this.already.includes(id)) return;

    this.already.push(id);
    this.count++;
  }

  ngOnDestroy(){
    clearInterval(this.interval);
  }
}
