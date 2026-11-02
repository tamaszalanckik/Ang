import { Directive, EventEmitter, HostBinding, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appUstbeDobas]',
})
export class UstbeDobas {
  @HostBinding("class.beleesett") value = false;

  @HostListener("click")
  onClick(){
    this.value = true;
    this.emitter.emit({msg: "Sikeres beleboncolás."});
  }

  @Output() emitter = new EventEmitter<{msg: string}>();
}