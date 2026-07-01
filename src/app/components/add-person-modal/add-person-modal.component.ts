import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PersonService } from '../../services/person.service';

@Component({
  selector: 'app-add-person-modal',
  imports: [ReactiveFormsModule],
  templateUrl: './add-person-modal.component.html',
  styleUrl: './add-person-modal.component.css',
})
export class AddPersonModalComponent {
  private readonly fb = inject(FormBuilder);
  private readonly personService = inject(PersonService);

  saved = output<void>();
  cancelled = output<void>();

  protected readonly age = signal(0);

  protected readonly form = this.fb.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    birthDate: ['', Validators.required],
    address: ['', Validators.required],
  });

  onBirthDateChange(): void {
    const birthDate = this.form.get('birthDate')?.value;
    this.age.set(PersonService.calculateAge(birthDate ?? ''));
  }

  onSave(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { firstName, lastName, birthDate, address } = this.form.getRawValue();
    this.personService.add({
      firstName: firstName!,
      lastName: lastName!,
      birthDate: birthDate!,
      age: this.age(),
      address: address!,
    });
    this.saved.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
