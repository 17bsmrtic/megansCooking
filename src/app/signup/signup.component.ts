import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, ElementRef, inject, Injector, afterNextRender, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { downloadIcs, endOf } from '../calendar';
import { SITE } from '../site.config';
import { Signup, SignupService } from '../signup.service';

const MAX_SEATS = 4;

@Component({
  selector: 'app-signup',
  imports: [CurrencyPipe, DatePipe, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  /** Lesson id from the URL. */
  readonly id = input.required<string>();

  readonly signups = inject(SignupService);
  private readonly host: ElementRef<HTMLElement> = inject(ElementRef);
  private readonly injector = inject(Injector);

  readonly site = SITE;
  readonly lesson = computed(() => this.signups.find(this.id()));
  readonly ends = computed(() => {
    const lesson = this.lesson();
    return lesson ? endOf(lesson) : null;
  });
  readonly seatsLeft = computed(() => {
    const lesson = this.lesson();
    return lesson ? this.signups.seatsLeft(lesson) : 0;
  });
  readonly waitlist = computed(() => this.seatsLeft() === 0);
  readonly maxSeats = computed(() => (this.waitlist() ? MAX_SEATS : Math.min(MAX_SEATS, this.seatsLeft())));

  readonly status = signal<'editing' | 'sending' | 'failed'>('editing');
  readonly done = signal<Signup | null>(null);

  readonly form = inject(FormBuilder).nonNullable.group({
    name: ['', [Validators.required, Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.pattern(/^\s*[^\s@]+@[^\s@]+\.[^\s@]+\s*$/)]],
    phone: [''],
    seats: [1],
    allergies: ['', Validators.maxLength(500)],
  });

  bad(field: 'name' | 'email'): boolean {
    const control = this.form.controls[field];
    return control.invalid && control.touched;
  }

  changeSeats(by: number): void {
    const next = this.form.controls.seats.value + by;
    this.form.controls.seats.setValue(Math.min(this.maxSeats(), Math.max(1, next)));
  }

  async submit(): Promise<void> {
    if (this.status() === 'sending') return;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focus('input.ng-invalid, textarea.ng-invalid');
      return;
    }
    const v = this.form.getRawValue();
    const signup: Signup = {
      lessonId: this.id(),
      name: v.name.trim(),
      email: v.email.trim(),
      phone: v.phone.trim(),
      seats: v.seats,
      allergies: v.allergies.trim(),
      waitlist: this.waitlist(),
    };
    this.status.set('sending');
    try {
      await this.signups.submit(signup);
      this.done.set(signup);
      this.status.set('editing');
      this.focus('h1');
    } catch {
      this.status.set('failed');
    }
  }

  addToCalendar(): void {
    const lesson = this.lesson();
    if (lesson) downloadIcs(lesson);
  }

  private focus(selector: string): void {
    afterNextRender(
      () => this.host.nativeElement.querySelector<HTMLElement>(selector)?.focus(),
      { injector: this.injector },
    );
  }
}
