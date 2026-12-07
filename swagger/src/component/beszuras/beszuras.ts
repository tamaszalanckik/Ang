import { Component, inject, signal } from '@angular/core';
import { BizServ } from '../../service/BizServ';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-beszuras',
  styleUrl: './beszuras.scss',
  templateUrl: './beszuras.html',
})
export class Beszuras {
  private readonly client = inject(BizServ);
  private readonly route = inject(Router);

  protected name = signal<string>("");
  protected id = signal<string>("");
  protected date = signal<number>(Date.now());

  public beszur(): void{
    this.client.create({
      name: this.name(),
      id: this.id(),
      date: this.date()
    }).subscribe({
      next: () => this.route.navigate(["/"]),
      error: (err) => console.log(err)
    })
  }
}
