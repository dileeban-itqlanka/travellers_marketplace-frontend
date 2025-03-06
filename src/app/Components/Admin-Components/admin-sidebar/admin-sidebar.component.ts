import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-admin-sidebar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-sidebar.component.html',
  styleUrl: './admin-sidebar.component.scss'
})
export class AdminSidebarComponent {
  @Output() itemSelected: EventEmitter<number> = new EventEmitter<number>();
  isMasterDataOpen: boolean = false;
  selectedItem: number | null = 0;
  isDropdownOpen: boolean = false;
  panelOpenState = false;

  toggleDropdown(): void {
    this.isDropdownOpen = !this.isDropdownOpen;
  }

  toggleMasterDataDropdown() {
    this.isMasterDataOpen = !this.isMasterDataOpen;
  }

  selectItem(item: number): void {
    this.selectedItem = item;
    this.itemSelected.emit(item);
  }
}
