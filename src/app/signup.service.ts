import { Injectable, signal } from '@angular/core';
import { LESSONS, Lesson } from './lessons';
import { SITE } from './site.config';

export interface Signup {
  lessonId: string;
  name: string;
  email: string;
  phone: string;
  seats: number;
  allergies: string;
  waitlist: boolean;
}

const STORAGE_KEY = 'cooking-signups';

@Injectable({ providedIn: 'root' })
export class SignupService {
  readonly previewMode = !SITE.signupEndpoint;

  /** Signups made in this browser. Only used by the site in preview mode. */
  private readonly saved = signal<Signup[]>(this.read());

  upcoming(): Lesson[] {
    const now = Date.now();
    return LESSONS.filter((l) => new Date(l.start).getTime() > now)
      .sort((a, b) => a.start.localeCompare(b.start));
  }

  find(id: string): Lesson | undefined {
    return this.upcoming().find((l) => l.id === id);
  }

  seatsLeft(lesson: Lesson): number {
    const mine = this.saved()
      .filter((s) => s.lessonId === lesson.id && !s.waitlist)
      .reduce((sum, s) => sum + s.seats, 0);
    return Math.max(0, lesson.seats - lesson.taken - mine);
  }

  async submit(signup: Signup): Promise<void> {
    if (this.previewMode) {
      this.saved.update((all) => [...all, signup]);
      this.write();
      return;
    }
    const lesson = LESSONS.find((l) => l.id === signup.lessonId);
    const res = await fetch(SITE.signupEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...signup, lesson: lesson?.title, start: lesson?.start }),
    });
    if (!res.ok) throw new Error(`Signup failed with status ${res.status}`);
  }

  private read(): Signup[] {
    if (!this.previewMode) return [];
    try {
      const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
      return Array.isArray(data) ? data : [];
    } catch {
      return [];
    }
  }

  private write(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.saved()));
    } catch {
      // Storage can be blocked or full; the signup still counts until reload.
    }
  }
}
