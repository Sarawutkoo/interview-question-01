import { Injectable } from '@angular/core';
import { Person } from '../models/person.model';

const STORAGE_KEY = 'persons';

@Injectable({ providedIn: 'root' })
export class PersonService {
  private persons: Person[] = this.loadFromStorage();
  private nextId = this.persons.length > 0 ? Math.max(...this.persons.map((p) => p.id)) + 1 : 1;

  getAll(): Person[] {
    return [...this.persons];
  }

  add(person: Omit<Person, 'id'>): Person {
    const newPerson: Person = { ...person, id: this.nextId++ };
    this.persons = [...this.persons, newPerson];
    this.saveToStorage();
    return newPerson;
  }

  getById(id: number): Person | undefined {
    return this.persons.find((p) => p.id === id);
  }

  static calculateAge(birthDate: string): number {
    if (!birthDate) return 0;
    const birthYear = new Date(birthDate).getFullYear();
    return new Date().getFullYear() - birthYear;
  }

  private loadFromStorage(): Person[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  private saveToStorage(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.persons));
  }
}
