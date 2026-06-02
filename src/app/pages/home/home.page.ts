import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { ContactService } from '../../services/contact.service';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  private readonly contactService = inject(ContactService);

  readonly contacts = this.contactService.contacts;
}
