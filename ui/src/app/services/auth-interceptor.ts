import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { API_URL } from './api';
import { Auth } from './auth';

/** Sends the stored token with every call to our API, and never to any other site. */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const token = inject(Auth).token();
  if (!token || !request.url.startsWith(API_URL)) {
    return next(request);
  }
  return next(request.clone({ setHeaders: { Authorization: `Bearer ${token}` } }));
};
