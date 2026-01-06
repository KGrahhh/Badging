import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './join.html',
  styleUrls: ['./join.css'],
})
export class Join {
  firstName = '';
  lastName = '';
  fullName = '';
  email = '';
  institution = '';
}
