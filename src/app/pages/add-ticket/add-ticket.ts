import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-add-ticket',
  standalone: true,
  imports: [
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule
  ],
  templateUrl: './add-ticket.html',
  styleUrl: './add-ticket.css'
})
export class AddTicketComponent {

  form = {
    title: '',
    description: '',
    status: 'open',
    customer: {
      name: '',
      email: '',
      phone: ''
    }
  };

  constructor(private http: HttpClient) {}

  submit() {
    this.http.post('http://127.0.0.1:8000/api/tickets/', this.form)
      .subscribe(() => alert('Ticket Created'));
  }
}
