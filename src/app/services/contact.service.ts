import { Injectable, signal } from '@angular/core';

import { Contact } from '../models/contact.model';

const STORAGE_KEY = 'agenda-contatos';

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly contactsSignal = signal<Contact[]>(this.loadFromStorage());

  readonly contacts = this.contactsSignal.asReadonly();

  add(contact: Omit<Contact, 'id'>): void {
    const newContact: Contact = {
      ...contact,
      id: crypto.randomUUID(),
    };

    this.contactsSignal.update((contacts) => [...contacts, newContact]);
    this.persist();
  }

  update(contact: Contact): void {
    this.contactsSignal.update((contacts) =>
      contacts.map((item) => (item.id === contact.id ? contact : item))
    );
    this.persist();
  }

  delete(id: string): void {
    this.contactsSignal.update((contacts) => contacts.filter((item) => item.id !== id));
    this.persist();
  }

  deleteAll(): void {
    this.contactsSignal.set([]);
    this.persist();
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.contactsSignal()));
  }

  private loadFromStorage(): Contact[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return [];
      }

      const parsed = JSON.parse(raw) as Contact[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
}
