import { Component, signal } from '@angular/core';

export interface Employee {
  firstName: string;
  lastName: string;
  age: number;
  favoriteColor: string;
}

@Component({
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm {
  protected readonly firstName = signal('');
  protected readonly lastName = signal('');
  protected readonly age = signal('');
  protected readonly favoriteColor = signal('');
  protected readonly submitted = signal<Employee | null>(null);

  protected onFirstNameInput(event: Event): void {
    console.log('onFirstNameInput', event);
    this.firstName.set((event.target as HTMLInputElement).value);
  }

  protected onLastNameInput(event: Event): void {
    this.lastName.set((event.target as HTMLInputElement).value);
  }

  protected onAgeInput(event: Event): void {
    this.age.set((event.target as HTMLInputElement).value);
  }

  protected onFavoriteColorInput(event: Event): void {
    this.favoriteColor.set((event.target as HTMLInputElement).value);
  }

  protected onSubmit(event: Event): void {
    event.preventDefault();
    this.submitted.set({
      firstName: this.firstName().trim(),
      lastName: this.lastName().trim(),
      age: Number(this.age()),
      favoriteColor: this.favoriteColor().trim(),
    });
  }

  protected submittedJson(): string {
    const employee = this.submitted();
    return employee ? JSON.stringify(employee, null, 2) : '';
  }
}
