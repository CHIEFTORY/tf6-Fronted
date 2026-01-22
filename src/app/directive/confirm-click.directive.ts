import { Directive, EventEmitter, HostListener, Input, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../componente/confirm-dialog/confirm-dialog';

@Directive({
  selector: '[appConfirmClick]',
  standalone: true
})
export class ConfirmClickDirective {

  @Input('appConfirmClick') message: string = '¿Estás seguro?';
  @Output() confirmed = new EventEmitter<void>();

  constructor(private dialog: MatDialog) {}



  private isDialogOpen = false;

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent) {
    // 🔥 Bloquear propagación completa (esto es lo que faltaba)
    event.preventDefault();
    event.stopPropagation();
    (event as any).stopImmediatePropagation?.();

    // ✅ Si ya está abierto, NO abrirlo otra vez
    if (this.isDialogOpen) return;
    this.isDialogOpen = true;

    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '420px',
      data: { message: this.message },
      disableClose: true // ✅ evita cierre raro por click afuera
    });

    dialogRef.afterClosed().subscribe((ok: boolean) => {
      this.isDialogOpen = false;

      if (ok) {
        this.confirmed.emit();
      }
    });
  }
}
