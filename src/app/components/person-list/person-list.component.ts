import { Component, OnInit, signal } from '@angular/core';
import { Person } from '../../models/person.model';
import { PersonService } from '../../services/person.service';
import { AddPersonModalComponent } from '../add-person-modal/add-person-modal.component';
import { ViewPersonModalComponent } from '../view-person-modal/view-person-modal.component';

@Component({
  selector: 'app-person-list',
  imports: [AddPersonModalComponent, ViewPersonModalComponent],
  templateUrl: './person-list.component.html',
  styleUrl: './person-list.component.css',
})
export class PersonListComponent implements OnInit {
  protected readonly persons = signal<Person[]>([]);
  protected readonly showAddModal = signal(false);
  protected readonly showViewModal = signal(false);
  protected readonly selectedPerson = signal<Person | null>(null);

  constructor(private readonly personService: PersonService) {}

  ngOnInit(): void {
    this.loadPersons();
  }

  loadPersons(): void {
    this.persons.set(this.personService.getAll());
  }

  openAddModal(): void {
    this.showAddModal.set(true);
  }

  closeAddModal(): void {
    this.showAddModal.set(false);
  }

  onPersonSaved(): void {
    this.closeAddModal();
    this.loadPersons();
  }

  openViewModal(person: Person): void {
    this.selectedPerson.set(person);
    this.showViewModal.set(true);
  }

  closeViewModal(): void {
    this.showViewModal.set(false);
    this.selectedPerson.set(null);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleDateString('th-TH');
  }
}
