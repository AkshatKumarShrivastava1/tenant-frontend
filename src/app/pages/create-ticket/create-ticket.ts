import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { ApiService } from '../../services/api';

@Component({
  selector: 'app-create-ticket',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatSelectModule
  ],
  templateUrl: './create-ticket.html',
})
export class CreateTicketComponent implements OnInit {

  tenantId!: string;
  assignees: any[] = [];

  // ✅ THIS IS YOUR ONLY FORM MODEL
  ticketForm = {
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    title: '',
    description: '',
    status: 'open',
    assignee: ''   // ✅ single assignee
  };

  constructor(private api: ApiService) {}

  ngOnInit() {
    const storedTenant = localStorage.getItem('tenantId');

    if (!storedTenant) {
      alert('Tenant not found. Please login again.');
      return;
    }

    this.tenantId = storedTenant;
    this.loadAssignees();
  }

  loadAssignees() {
    this.api.getEngineers(this.tenantId).subscribe({
      next: (res: any[]) => {
        this.assignees = res;
      },
      error: (err: any) => console.error('Assignee error:', err)
    });
  }

  // ✅ ✅ ✅ FINAL FIXED SUBMIT METHOD
  submitTicket() {

    const ticketData = {
  title: this.ticketForm.title,
  description: this.ticketForm.description,
  tenant: this.tenantId,
  assignees: this.ticketForm.assignee,
  customer_info: {
    name: this.ticketForm.customer_name,
    email: this.ticketForm.customer_email
  }
};


    this.api.createTicket(ticketData).subscribe({
      next: () => {
        alert('Ticket registered successfully ✅');

        // ✅ RESET FORM
        this.ticketForm = {
          customer_name: '',
          customer_email: '',
          customer_phone: '',
          title: '',
          description: '',
          status: 'open',
          assignee: ''
        };
      },
      error: (err: any) => console.error('Ticket error:', err)
    });
  }
}
