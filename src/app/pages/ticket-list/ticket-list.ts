// import { Component, OnInit } from '@angular/core';
// import { HttpClient } from '@angular/common/http';
// import { MatTableModule } from '@angular/material/table';
// import { MatCardModule } from '@angular/material/card';

// @Component({
//   selector: 'app-ticket-list',
//   standalone: true,
//   imports: [MatTableModule, MatCardModule],
//   templateUrl: './ticket-list.html',
//   styleUrl: './ticket-list.css'
// })
// export class TicketListComponent implements OnInit {

//   cols = ['title', 'status', 'customer'];
//   tickets: any[] = [];

//   constructor(private http: HttpClient) {}

//   ngOnInit() {
//     this.http.get<any[]>('http://127.0.0.1:8000/api/tickets/')
//       .subscribe(res => this.tickets = res);
//   }
// }

import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';

@Component({
  standalone: true,
  imports: [MatTableModule],
  templateUrl: './ticket-list.html'
})
export class TicketListComponent implements OnInit {

  tenantName = localStorage.getItem('tenant_name');
  cols = ['title', 'status', 'customer'];
  tickets: any[] = [];

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit() {
    const tenantId = localStorage.getItem('tenant_id');

    this.http.get<any[]>(
      'http://127.0.0.1:8000/api/tickets/',
      { headers: { 'X-TENANT-ID': tenantId! } }
    ).subscribe(res => this.tickets = res);
  }

  view(id: number) {
    this.router.navigate(['/ticket', id]);
  }
}

