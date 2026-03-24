import { Directive, ElementRef, HostListener, inject, output } from '@angular/core';

@Directive({ selector: '[appClickOutside]' })
export class ClickOutside {
  readonly elementRef = inject(ElementRef);

  readonly clickOutside = output<void>();

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: PointerEvent): void {
    const isInsideClick = this.elementRef.nativeElement.contains(event.target);

    if (!isInsideClick) {
      this.clickOutside.emit();
    }
  }
}
