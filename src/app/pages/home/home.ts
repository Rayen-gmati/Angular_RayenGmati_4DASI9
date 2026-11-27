import { Component } from '@angular/core';
import { Conference } from '../../models/conference';
import { ORGANIZERS } from '../../data/organizers';
import { OrganizerList } from '../../components/organizer-list/organizer-list';

@Component({
  selector: 'app-home',
  imports: [OrganizerList],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly conferences: Conference[] = [
    {
      picture: '/images/conferences/innovation.svg',
      title: 'Tunisian Innovation Summit',
      date: '10 décembre 2026',
      adress: 'Cité de la Culture, Tunis',
      available_Places: 42,
      organizers: [ORGANIZERS[0], ORGANIZERS[1]],
    },
    {
      picture: '/images/conferences/ai.svg',
      title: 'L’intelligence artificielle au service de la santé',
      date: '16 janvier 2027',
      adress: 'Technopole El Ghazala, Ariana',
      available_Places: 0,
      organizers: [ORGANIZERS[2]],
    },
    {
      picture: '/images/conferences/green-tech.svg',
      title: 'Green Tech & avenir durable',
      date: '5 février 2027',
      adress: 'Hôtel Sousse Palace, Sousse',
      available_Places: 18,
      organizers: [],
    },
    {
      picture: '/images/conferences/cybersecurity.svg',
      title: 'Cybersécurité : protéger le monde connecté',
      date: '19 février 2027',
      adress: 'Palais des Sciences, Monastir',
      available_Places: 67,
      organizers: [ORGANIZERS[1], ORGANIZERS[3]],
    },
  ];
}
