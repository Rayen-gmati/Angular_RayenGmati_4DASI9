import { Organizer } from './organizer';

export class Conference {
  picture!: string;
  title!: string;
  date!: string;
  adress!: string;
  available_Places!: number;
  organizers!: Organizer[];
}
