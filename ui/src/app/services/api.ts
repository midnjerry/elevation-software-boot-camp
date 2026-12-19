import { HttpErrorResponse } from '@angular/common/http';

export const API_URL = 'http://localhost:8080/api';

/** Shown when HttpClient reports status 0: the backend is down or CORS blocked the call. */
export const API_UNREACHABLE_MESSAGE = 'Could not reach the API. Start the backend and try again.';

/** Turns a failed call into a message: no answer, the API's reason for a 400, or the fallback. */
export function apiErrorMessage(error: HttpErrorResponse, fallback: string): string {
  if (error.status === 0) {
    return API_UNREACHABLE_MESSAGE;
  }
  if (error.status === 400 && error.error?.message) {
    return error.error.message;
  }
  return fallback;
}
