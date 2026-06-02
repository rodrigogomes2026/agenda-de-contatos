import { Component, inject } from '@angular/core';

import { ContactFormComponent } from '../../components/contact-form/contact-form.component';
import { ContactListComponent } from '../../components/contact-list/contact-list.component';
import { Contact } from '../../models/contact.model';
import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-contacts-page',
  imports: [ContactFormComponent, ContactListComponent],
  templateUrl: './contacts.page.html',
  styleUrl: './contacts.page.scss',
})
export class ContactsPage {
  private readonly contactService = inject(ContactService);

  readonly contacts = this.contactService.contacts;
  editingContact: Contact | null = null;

  onSave(contactData: Omit<Contact, 'id'>): void {
    if (this.editingContact) {
      this.contactService.update({ ...this.editingContact, ...contactData });
      this.editingContact = null;
      return;
    }

    this.contactService.add(contactData);
  }

  onEdit(contact: Contact): void {
    this.editingContact = contact;
  }

  onCancelEdit(): void {
    this.editingContact = null;
  }

  onRemove(id: string): void {
    if (this.editingContact?.id === id) {
      this.editingContact = null;
    }

    if (confirm('Deseja excluir este contato?')) {
      this.contactService.delete(id);
    }
  }

  onRemoveAll(): void {
    if (confirm('Deseja excluir todos os contatos? Esta ação não pode ser desfeita.')) {
      this.editingContact = null;
      this.contactService.deleteAll();
    }
  }
}
