import { Component, inject, signal } from '@angular/core';
import { TractInterface } from '../../interfaces/tract-interface';
import { TractService } from '../../services/tract-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [],
  selector: 'app-show',
  styleUrl: './show.scss',
  templateUrl: './show.html',
})
export class Show {
  private readonly httpService = inject(TractService);
  private readonly tractos = signal<TractInterface[]>([]);

  public ngOnInit(): void{
    this.load();
  }

  public load(): void{
    const a = this.httpService.allTractor();
    console.log(a);


    this.httpService.createTractor({
      identifier: "0000",
      model: "0000",
      purchase_date: "2026-01-01",
      vin: "00000"
    });
  }

  public delete(id: string){
    this.httpService.deleteTract(id).subscribe({
      next: () => this.load(),
      error: (err: HttpErrorResponse) => { console.log(err); }
    });
  }
}
