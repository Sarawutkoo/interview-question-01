import { Component, input, output } from '@angular/core';
import { Person } from '../../models/person.model';

@Component({
  selector: 'app-view-person-modal',
  templateUrl: './view-person-modal.component.html',
  styleUrl: './view-person-modal.component.css',
})
export class ViewPersonModalComponent {
  person = input.required<Person>();
  closed = output<void>();

  onClose(): void {
    this.closed.emit();
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('th-TH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }
}
