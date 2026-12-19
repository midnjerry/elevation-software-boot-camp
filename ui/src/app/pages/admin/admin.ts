import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AdminHeader } from '../../components/admin-header/admin-header';
import { Auth } from '../../services/auth';

@Component({
  selector: 'app-admin',
  imports: [AdminHeader, RouterLink],
  templateUrl: './admin.html',
})
export class Admin {
  protected readonly auth = inject(Auth);
}
