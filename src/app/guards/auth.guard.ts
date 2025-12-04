
import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {

    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const tenantId = localStorage.getItem('tenantId');

    if (loggedIn && tenantId) {
      return true;
    }

    // if tenant or login missing → logout properly
    localStorage.clear();
    this.router.navigate(['/login']);
    return false;
  }
}
