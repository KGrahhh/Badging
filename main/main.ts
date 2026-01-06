import { Component } from '@angular/core';

@Component({
  selector: 'app-main',
  imports: [],
  templateUrl: './main.html',
  styleUrl: './main.css',
})
export class Main {
  title = 'Research Conferences';
  subtitle = 'Join our Online Events this 2026!';

cities = [
    { name: 'France', image: '/france.jpg'},
    { name: 'Seoul', image: '/seoul.jpg' },
    { name: 'San Francisco', image: '/san.jpg' },
    { name: 'Boston', image: '/boston.jpg' }
  ];
}

