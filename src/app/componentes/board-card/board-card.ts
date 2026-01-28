import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Member {
  initials: string;
  color: string;
}

export interface Board {
  id: number;
  title: string;
  description: string;
  gradient: string;
  isFavorite: boolean;
  members: Member[];
  tasksCount: number;
  attachmentsCount: number;
  category?: string; // ✅ DEBE ESTAR AQUÍ
}

@Component({
  selector: 'app-board-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './board-card.html',
  styleUrl: './board-card.css'
})
export class BoardCard {
  @Input() board!: Board;
  @Input() isCreateCard = false;
  @Output() boardClick = new EventEmitter<Board>();
  @Output() favoriteToggle = new EventEmitter<Board>();
  @Output() createBoard = new EventEmitter<void>();

  onBoardClick(): void {
    if (this.isCreateCard) {
      this.createBoard.emit();
    } else {
      this.boardClick.emit(this.board);
    }
  }

  onFavoriteClick(event: Event): void {
    event.stopPropagation();
    this.favoriteToggle.emit(this.board);
  }

  get displayMembers(): Member[] {
    return this.board?.members?.slice(0, 3) || [];
  }

  get remainingMembers(): number {
    const total = this.board?.members?.length || 0;
    return Math.max(0, total - 3);
  }
}
