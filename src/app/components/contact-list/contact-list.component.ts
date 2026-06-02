import {
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
  SimpleChanges,
} from '@angular/core';

import { Contact } from '../../models/contact.model';

const PAGE_SIZE = 5;

@Component({
  selector: 'app-contact-list',
  imports: [],
  templateUrl: './contact-list.component.html',
  styleUrl: './contact-list.component.scss',
})
export class ContactListComponent implements OnChanges {
  @Input({ required: true }) contacts: Contact[] = [];
  @Input() editingContactId: string | null = null;
  @Output() edit = new EventEmitter<Contact>();
  @Output() remove = new EventEmitter<string>();
  @Output() removeAll = new EventEmitter<void>();

  readonly pageSize = PAGE_SIZE;
  currentPage = 1;

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.contacts.length / this.pageSize));
  }

  get paginatedContacts(): Contact[] {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.contacts.slice(start, start + this.pageSize);
  }

  get rangeStart(): number {
    if (this.contacts.length === 0) {
      return 0;
    }

    return (this.currentPage - 1) * this.pageSize + 1;
  }

  get rangeEnd(): number {
    return Math.min(this.currentPage * this.pageSize, this.contacts.length);
  }

  get showPagination(): boolean {
    return this.contacts.length > this.pageSize;
  }

  getInitials(name: string): string {
    return name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['contacts'] && this.currentPage > this.totalPages) {
      this.currentPage = this.totalPages;
    }
  }

  goToPage(page: number): void {
    this.currentPage = Math.min(Math.max(1, page), this.totalPages);
  }

  previousPage(): void {
    this.goToPage(this.currentPage - 1);
  }

  nextPage(): void {
    this.goToPage(this.currentPage + 1);
  }
}
