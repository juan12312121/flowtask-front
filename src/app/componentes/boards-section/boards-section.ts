import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BoardCard, Board } from '../board-card/board-card';

@Component({
  selector: 'app-boards-section',
  standalone: true,
  imports: [CommonModule, BoardCard],
  templateUrl: './boards-section.html',
  styleUrl: './boards-section.css'
})
export class BoardsSection {
  @Input() title = '';
  @Input() icon = '';  // ✅ Nueva propiedad para el icono
  @Input() iconColor = '#5e6c84';  // ✅ Color del icono (por defecto gris)
  @Input() boards: Board[] = [];
  @Input() showCreateCard = true;
  @Output() boardClick = new EventEmitter<Board>();
  @Output() favoriteToggle = new EventEmitter<Board>();
  @Output() createBoard = new EventEmitter<void>();
  @Output() viewAll = new EventEmitter<void>();

  onBoardClick(board: Board): void {
    this.boardClick.emit(board);
  }

  onFavoriteToggle(board: Board): void {
    this.favoriteToggle.emit(board);
  }

  onCreateBoard(): void {
    this.createBoard.emit();
  }

  onViewAll(event: Event): void {
    event.preventDefault();
    this.viewAll.emit();
  }
}
