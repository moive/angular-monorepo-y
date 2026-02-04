import { Directive, ElementRef, inject, OnInit } from '@angular/core';

@Directive({
  selector: '[libPrimary]',
})
export class PrimaryDirective implements OnInit {
  private readonly el = inject<ElementRef<HTMLButtonElement>>(ElementRef);

  ngOnInit(): void {
    this.setColor();
  }
  setColor() {
    this.el.nativeElement.style.backgroundColor = 'yellow';
    this.el.nativeElement.style.color = 'black';
  }
}
