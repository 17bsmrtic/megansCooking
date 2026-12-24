export type Dish = 'pasta' | 'dumplings' | 'bread' | 'curry' | 'tacos' | 'pie';

export interface Lesson {
  id: string;
  title: string;
  description: string;
  dish: Dish;
  /** Local start time, e.g. 2027-01-14T18:30 */
  start: string;
  hours: number;
  price: number;
  seats: number;
  /** Seats already taken. Update this as signups come in. */
  taken: number;
  beginner: boolean;
  vegetarian: boolean;
}

/** Sample schedule. Lessons disappear from the site once they've started. */
export const LESSONS: Lesson[] = [
  {
    id: 'fresh-pasta',
    title: 'Fresh pasta by hand',
    description: 'Mix, knead and roll egg dough with a rolling pin, then cut tagliatelle and toss it in brown butter and sage.',
    dish: 'pasta', start: '2027-01-14T18:30', hours: 3, price: 65,
    seats: 10, taken: 4, beginner: true, vegetarian: true,
  },
  {
    id: 'dumplings',
    title: 'Dumplings, folded and fried',
    description: 'Pork and chive filling, three folds to practice, and the steam-then-crisp method that stops them sticking.',
    dish: 'dumplings', start: '2027-01-23T16:00', hours: 3, price: 70,
    seats: 10, taken: 8, beginner: true, vegetarian: false,
  },
  {
    id: 'first-loaf',
    title: 'Your first good loaf',
    description: 'Shape, score and bake a round country loaf in a pot. You take home a second dough to bake the next morning.',
    dish: 'bread', start: '2027-01-31T10:00', hours: 4, price: 60,
    seats: 8, taken: 8, beginner: true, vegetarian: true,
  },
  {
    id: 'weeknight-curry',
    title: 'Two curries for a weeknight',
    description: 'Toast and grind your own spices, then cook a chickpea curry and a coconut one side by side, with rice.',
    dish: 'curry', start: '2027-02-10T18:30', hours: 2.5, price: 55,
    seats: 10, taken: 3, beginner: true, vegetarian: true,
  },
  {
    id: 'tacos',
    title: 'Tacos from the tortilla up',
    description: 'Press and griddle corn tortillas, char two salsas, and slice skirt steak so it stays tender.',
    dish: 'tacos', start: '2027-02-19T18:30', hours: 3, price: 70,
    seats: 10, taken: 5, beginner: false, vegetarian: false,
  },
  {
    id: 'lattice-pie',
    title: 'Pie crust and a proper lattice',
    description: 'Cold butter, quick hands and a woven top. Everyone bakes a small cherry pie to take home.',
    dish: 'pie', start: '2027-02-27T13:00', hours: 3.5, price: 65,
    seats: 8, taken: 2, beginner: false, vegetarian: true,
  },
];
