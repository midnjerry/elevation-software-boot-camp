import { Component } from '@angular/core';
import { ApiCheckView } from '../../components/api-check-view/api-check-view';
import { BackHomeLink } from '../../components/back-home-link/back-home-link';
import { EmployeeForm } from '../../components/employee-form/employee-form';

@Component({
  imports: [ApiCheckView, BackHomeLink, EmployeeForm],
  selector: 'app-andrew-page',
  styleUrl: './andrew-page.css',
  templateUrl: './andrew-page.html',
})
export class AndrewPage {}
