import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlateComponent } from '../plate/plate.component';
import { SignupService } from '../signup.service';

type Filter = 'all' | 'beginner' | 'vegetarian';

@Component({
  selector: 'app-home',
  imports: [CurrencyPipe, DatePipe, PlateComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  readonly signups = inject(SignupService);
  private readonly lessons = this.signups.upcoming();

  readonly hasLessons = this.lessons.length > 0;
  readonly filter = signal<Filter>('all');
  readonly filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All lessons' },
    { value: 'beginner', label: 'Good for beginners' },
    { value: 'vegetarian', label: 'Vegetarian' },
  ];

  readonly shown = computed(() => {
    const f = this.filter();
    return f === 'all' ? this.lessons : this.lessons.filter((l) => l[f]);
  });
}
