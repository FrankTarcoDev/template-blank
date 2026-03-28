import { Component, HostListener, input, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface BottomNavItem {
  icon: string
  label: string
  action?: () => void
  active?: boolean
  type?: 'button' | 'dropdown'
  onOpen?: () => void
  items?: Array<{
    icon: string;
    label: string;
    action: () => void;
    value?: string
  }>
}

@Component({
  selector: 'app-bottom-navigation',
  imports: [CommonModule],
  templateUrl: './bottom-navigation.component.html',
  styleUrls: ['./bottom-navigation.component.scss'],
})

export class BottomNavigationComponent {

  menuItems = input<BottomNavItem[]>([])
  isVisible = input<boolean>(true)
  itemClick = output<{ index: number, item: BottomNavItem }>()

  activeDropdown = signal<number | null>(null)

  @HostListener('document:click')
  onDocumentClick() {
    this.activeDropdown.set(null)
  }

  toggleDropdown(index: number, event?: MouseEvent) {
    if (event) event.stopPropagation()
    const isOpening = this.activeDropdown() != index
    this.activeDropdown.set(isOpening ? index : null)
    if (isOpening) {
      const item = this.menuItems()[index]
      item?.onOpen?.()
    }
  }

  onItemClick(index: number, item: BottomNavItem, event?: MouseEvent) {
    if (event) event.stopPropagation()
    this.activeDropdown.set(null)
    this.itemClick.emit({ index, item })
    if (item.action) item.action()
  }

  onSubItemClick(subItem: any, event?: MouseEvent) {
    if (event) event.stopPropagation()
    this.activeDropdown.set(null)
    if (subItem.action) subItem.action()
  }

  onDropdownClick(event: MouseEvent) { event.stopPropagation() }
}