// src/app/pages/dashboard/dashboard.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDividerModule } from '@angular/material/divider';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDividerModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {
  tenantId = '';
  tenantName = '';
  tickets: any[] = [];
  engineers: any[] = [];
  showForm = false;

  // form model
  ticket = {
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    title: '',
    description: '',
    assignees: [] as number[]
  };

  // columns for material table
  displayedColumns = ['title', 'customer', 'status', 'view'];

  constructor(private api: ApiService, private cdr: ChangeDetectorRef, private router: Router ) {}

  ngOnInit() {
    // read tenant id and tenant name set at login
    this.tenantId = localStorage.getItem('tenantId') || '';
    this.tenantName = localStorage.getItem('tenantName') || '';

    if (!this.tenantId) {
  this.router.navigate(['/login']);
  return;
}



    // load DATA immediately
    this.loadTickets();
    this.loadEngineers();
  }

  loadTickets() {
    this.api.getTicketsByTenant(this.tenantId).subscribe({
      next: (res: any[]) => {
        // assign inside a microtask to avoid ExpressionChangedAfterItHasBeenCheckedError
        Promise.resolve().then(() => {
          this.tickets = res || [];
          // ensure change detection runs
          this.cdr.detectChanges();
        });
      },
      error: (err) => {
        console.error('Tickets load error', err);
        this.tickets = [];
      }
    });
  }

  loadEngineers() {
    this.api.getEngineers(this.tenantId).subscribe({
      next: (res: any[]) => (this.engineers = res || []),
      error: (err) => {
        console.error('Engineers load error', err);
        this.engineers = [];
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
  }

  resetForm() {
    this.ticket = {
      customer_name: '',
      customer_email: '',
      customer_phone: '',
      title: '',
      description: '',
      assignees: []
    };
  }

  submitTicket() {
    // payload matches serializer: tenant required, customer_info required
    const payload = {
      title: this.ticket.title,
      description: this.ticket.description,
      status: 'open',
      tenant: Number(this.tenantId),

      customer_info: {
        name: this.ticket.customer_name,
        email: this.ticket.customer_email,
        phone: this.ticket.customer_phone
      },

      // backend expects list of engineer PKs (or empty list)
      assignees: this.ticket.assignees
    };

    console.log('✅ Sending Payload:', payload);

    this.api.createTicket(payload).subscribe({
      next: () => {
        alert('Ticket created');
        this.resetForm();
        this.showForm = false;
        this.loadTickets(); // immediate refresh
      },
      error: (err) => {
        console.error('Ticket creation failed:', err.error || err);
        alert('Ticket creation failed: ' + JSON.stringify(err.error || err));
      }
    });
  }
}
