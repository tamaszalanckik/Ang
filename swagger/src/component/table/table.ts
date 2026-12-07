import { Component, inject, signal } from '@angular/core';
import { Biz } from '../../interface/biz';
import { BizServ } from '../../service/BizServ';

@Component({
  imports: [],
  selector: 'app-table',
  styleUrl: './table.scss',
  templateUrl: './table.html',
})
export class Table {
  public bizonyitvany = signal<Biz[]>([]);
  private readonly client = inject(BizServ);

  public ngOnInit(): void{
    this.getAll();
  }

  private getAll(): void{
    this.client.getAll().subscribe({
      next: (c) => this.bizonyitvany.set(c)
    });
  } 

  public delete(): void{
    const id = 5;

    this.client.delete(id).subscribe({
      next: () => console.log("succes"),
      error: (err) => console.log(err)
    });
  }
}
