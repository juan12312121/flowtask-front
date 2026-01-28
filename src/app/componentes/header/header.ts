import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {
  @Output() menuToggle = new EventEmitter<void>();
  @Output() createBoard = new EventEmitter<void>();  // ✅ NUEVO EVENTO

  searchQuery = '';
  notificationCount = 3;
  userInitials = 'JD';

  onMenuToggle(): void {
    this.menuToggle.emit();
  }

  onSearch(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.searchQuery = target.value;
    console.log('Searching for:', this.searchQuery);
  }

  onCreateBoard(): void {
    console.log('Create board clicked from header');
    this.createBoard.emit();  // ✅ EMITIR EVENTO
  }

  onNotifications(): void {
    console.log('Notifications clicked');
  }

  onHelp(): void {
    console.log('Help clicked');
  }

  onUserMenu(): void {
    console.log('User menu clicked');
  }
}
