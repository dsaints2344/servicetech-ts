import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiEnvelope, StatusResponse } from '../models/api.model';
import { User } from '../models/user.model';

export interface ProfilePayload {
  name?: string;
  email?: string;
  file_id?: number;
}

export interface PasswordPayload {
  password_current: string;
  password: string;
  password_confirmation: string;
}

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/user`;

  /** GET /api/user — mirrors CurrentUserController::show(). */
  getCurrent(): Observable<User> {
    return this.http.get<ApiEnvelope<User>>(this.base).pipe(map((r) => r.data));
  }

  updateProfile(payload: ProfilePayload): Observable<User> {
    return this.http.patch<ApiEnvelope<User>>(this.base, payload).pipe(map((r) => r.data));
  }

  updatePassword(payload: PasswordPayload): Observable<StatusResponse> {
    return this.http.patch<StatusResponse>(`${this.base}/password`, payload);
  }
}
