import { Component } from '@angular/core';

@Component({
  selector: 'app-partners',
  imports: [],
  templateUrl: './partners.html',
  styleUrl: './partners.css',
})
export class Partners {
partners = [
  {name: 'Microsoft', level: 'Platinum'},
  {name: 'Apple', level: 'Gold'},
  {name: 'Google', level: 'Silver'},
  {name: 'Amazon', level: 'Bronze'}
];
}
