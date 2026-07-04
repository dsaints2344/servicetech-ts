import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiEnvelope, CreatedResponse, StatusResponse } from '../models/api.model';
import { Team, TeamPayload } from '../models/team.model';

@Injectable({ providedIn: 'root' })
export class TeamsService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/teams`;

  list(): Observable<Team[]> {
    return this.http.get<ApiEnvelope<Team[]>>(this.base).pipe(map((r) => r.data));
  }

  get(id: number | string): Observable<Team> {
    return this.http.get<ApiEnvelope<Team>>(`${this.base}/${id}`).pipe(map((r) => r.data));
  }

  create(payload: TeamPayload): Observable<CreatedResponse> {
    return this.http.post<CreatedResponse>(`${this.base}/store`, payload);
  }

  update(id: number | string, payload: TeamPayload): Observable<Team> {
    return this.http.put<ApiEnvelope<Team>>(`${this.base}/${id}`, payload).pipe(map((r) => r.data));
  }

  /** DELETE /teams/:id/destroy — soft delete. */
  remove(id: number): Observable<StatusResponse> {
    return this.http.delete<StatusResponse>(`${this.base}/${id}/destroy`);
  }

  /** POST /teams/destroy — bulk soft delete. */
  removeMany(ids: number[]): Observable<StatusResponse> {
    return this.http.post<StatusResponse>(`${this.base}/destroy`, { ids });
  }
}
