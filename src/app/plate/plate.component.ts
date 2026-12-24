import { Component, input } from '@angular/core';
import { Dish } from '../lessons';

/** A top-down enamel plate with one of the lesson dishes on it. Decorative. */
@Component({
  selector: 'app-plate',
  templateUrl: './plate.component.html',
  styles: `:host { display: block; } svg { display: block; width: 100%; height: auto; overflow: visible; }`,
})
export class PlateComponent {
  readonly dish = input.required<Dish>();

  readonly sixths = [0, 60, 120, 180, 240, 300];
  readonly strands = [0, 24, 48, 72, 96, 120, 144, 168];
  readonly strips = [-39, -13, 13, 39];
  readonly crimps = Array.from({ length: 24 }, (_, i) => i * 15);

  /** Half-length of a lattice strip at this offset from the pie's center. */
  chord(offset: number): number {
    return Math.round(Math.sqrt(56 ** 2 - offset ** 2));
  }
}
