import { Component, EventEmitter, Output, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-create-board-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create-board-modal.html',
  styleUrl: './create-board-modal.css'
})
export class CreateBoardModal {
  @Input() isOpen = false;
  @Input() workspaceId = 1; // ID del workspace por defecto
  @Output() close = new EventEmitter<void>();
  @Output() create = new EventEmitter<{ nombre: string; color: string; workspaceId: number }>();

  boardForm: FormGroup;
  selectedColor = '#0079bf';

  colors = [
    { name: 'Azul', value: '#0079bf' },
    { name: 'Verde', value: '#61bd4f' },
    { name: 'Naranja', value: '#ff9f1a' },
    { name: 'Rojo', value: '#eb5a46' },
    { name: 'Púrpura', value: '#c377e0' },
    { name: 'Rosa', value: '#ff78cb' },
    { name: 'Amarillo', value: '#f2d600' },
    { name: 'Turquesa', value: '#00c2e0' },
    { name: 'Gris', value: '#5e6c84' }
  ];

  gradients = [
    { name: 'Gradient 1', value: 'linear-gradient(135deg, #667eea, #764ba2)' },
    { name: 'Gradient 2', value: 'linear-gradient(135deg, #f093fb, #f5576c)' },
    { name: 'Gradient 3', value: 'linear-gradient(135deg, #4facfe, #00f2fe)' },
    { name: 'Gradient 4', value: 'linear-gradient(135deg, #43e97b, #38f9d7)' },
    { name: 'Gradient 5', value: 'linear-gradient(135deg, #fa709a, #fee140)' }
  ];

  constructor(private fb: FormBuilder) {
    this.boardForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      descripcion: ['']
    });
  }

  onClose(): void {
    this.close.emit();
    this.resetForm();
  }

  onOverlayClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.onClose();
    }
  }

  selectColor(color: string): void {
    this.selectedColor = color;
  }

  onSubmit(): void {
    if (this.boardForm.valid) {
      this.create.emit({
        nombre: this.boardForm.value.nombre,
        color: this.selectedColor,
        workspaceId: this.workspaceId
      });
      this.resetForm();
    }
  }

  resetForm(): void {
    this.boardForm.reset();
    this.selectedColor = '#0079bf';
  }

  get f() {
    return this.boardForm.controls;
  }
}
