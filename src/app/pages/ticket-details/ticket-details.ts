
// src/app/pages/ticket-details/ticket-details.ts
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiService } from '../../services/api';

import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { catchError, of, Subscription, timeout } from 'rxjs';

@Component({
  selector: 'app-ticket-details',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './ticket-details.html',
  styleUrls: ['./ticket-details.css']
})
export class TicketDetailsComponent implements OnInit {
  ticket: any = null;
  tenantId = '';
  loading = true;
  errorMsg: string | null = null;
  private sub: Subscription | null = null;

  // <-- inject ChangeDetectorRef
  constructor(
    private route: ActivatedRoute,
    private api: ApiService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.tenantId = localStorage.getItem('tenantId') || '';
    console.log('TicketDetails init: tenantId=', this.tenantId);

    if (!this.tenantId) {
      this.errorMsg = 'Session expired or tenant missing. Redirecting to login...';
      console.warn(this.errorMsg);
      setTimeout(() => this.router.navigate(['/login']), 800);
      return;
    }

    const idStr = this.route.snapshot.paramMap.get('id');
    const id = idStr ? Number(idStr) : NaN;
    console.log('TicketDetails init: route idStr=', idStr, 'parsed id=', id);

    if (!id || isNaN(id)) {
      this.errorMsg = 'Invalid ticket id in URL';
      console.error(this.errorMsg);
      this.loading = false;
      setTimeout(() => this.router.navigate(['/dashboard', this.tenantId]), 800);
      return;
    }

    this.loadTicket(id);
  }

  loadTicket(id: number) {
    this.loading = true;
    this.errorMsg = null;
    console.log(`Requesting ticket id=${id} tenant=${this.tenantId}`);

    this.sub = this.api.getTicketById(id, this.tenantId)
      .pipe(
        timeout(8000),
        catchError(err => {
          console.error('getTicketById caught:', err);
          this.errorMsg = this._formatError(err);
          this.loading = false;
          // ensure view updates
          this.cdr.detectChanges();
          return of(null);
        })
      )
      .subscribe(res => {
        console.log('getTicketById response:', res);

        if (!res) {
          // already handled or error
          console.log('Response is null/empty — leaving loading state:', this.loading);
          return;
        }

        // assign and force CD
        this.ticket = res;
        this.loading = false;

        // IMPORTANT: force Angular to update view immediately
        this.cdr.detectChanges();

        // debug log to confirm values that template will see
        console.log('After assign -> loading=', this.loading, 'ticket=', this.ticket);
      });
  }

  public goToDashboard(): void {
    this.router.navigate(['/dashboard', this.tenantId]);
  }

  public goToLogin(): void {
    this.router.navigate(['/login']);
  }

  deleteTicket() {
    if (!this.ticket || !this.ticket.id) {
      alert('No ticket selected to delete.');
      return;
    }

    if (!confirm('Delete this ticket?')) return;

    this.api.deleteTicket(this.ticket.id).subscribe({
      next: () => {
        alert('Deleted Successfully');
        this.router.navigate(['/dashboard', this.tenantId]);
      },
      error: err => {
        console.error('deleteTicket error:', err);
        alert('Failed to delete ticket');
      }
    });
  }

  private _formatError(err: any) {
    if (!err) return 'Unknown error';
    if (err.name === 'TimeoutError') return 'Request timed out.';
    if (err.status) return `Server error ${err.status}: ${JSON.stringify(err.error || err.message)}`;
    return typeof err === 'string' ? err : JSON.stringify(err);
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
