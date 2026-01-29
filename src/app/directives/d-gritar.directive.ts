import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appDGritar]'
})
export class DGritarDirective {

  constructor(private el: ElementRef) { }

  @HostListener('mouseenter')
  onMouseEnter(){
    this.el.nativeElement.style.color = 'red';
  }

  @HostListener('mouseleave')
  onMouseLeave(){
    this.el.nativeElement.style.color = 'black';
  }
}
