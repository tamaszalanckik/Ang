import { ChangeDetectorRef, Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appSzemmelVeres]',
})
export class SzemmelVeres {
  private interval!: ReturnType<typeof setTimeout>

  constructor(private ref: ChangeDetectorRef) {}

  @HostBinding("class.megatkozott") megatkozott = false;

  @HostListener("mouseenter")
  start(){
    this.interval = setTimeout(() => {
      this.megatkozott = true;
      this.ref.detectChanges();
    }, 2000);
  }

  @HostListener("mouseleave")
  stop(){
    this.megatkozott = false;
    clearTimeout(this.interval);
  }
}