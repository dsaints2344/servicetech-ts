import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TuiAlertService, TuiButton } from '@taiga-ui/core';
import { TeamsService } from '../../core/services/teams.service';
import { Team } from '../../core/models/team.model';

/**
 * Teams list — the working port of the Buefy teams table (the original
 * TeamsIndex.vue was a half-wired /clients sample; this targets the real API).
 */
@Component({
  selector: 'app-teams-index',
  imports: [RouterLink, TuiButton],
  template: `
    <section class="section">
      <div class="head">
        <h1 class="title">Teams</h1>
        <div class="actions">
          <button
            tuiButton
            type="button"
            [disabled]="checked().length === 0"
            (click)="deleteChecked()"
          >
            Delete ({{ checked().length }})
          </button>
          <a tuiButton routerLink="/teams/new">New team</a>
        </div>
      </div>

      @if (loading()) {
        <p class="muted">Fetching data…</p>
      } @else if (teams().length === 0) {
        <p class="muted">Nothing's here…</p>
      } @else {
        <table class="table">
          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>Email</th>
              <th>Telephone</th>
              <th>Route</th>
              <th>Created</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            @for (team of teams(); track team.id) {
              <tr>
                <td>
                  <input
                    type="checkbox"
                    [checked]="isChecked(team.id)"
                    (change)="toggle(team.id)"
                  />
                </td>
                <td>{{ team.name }}</td>
                <td>{{ team.email }}</td>
                <td>{{ team.telephone }}</td>
                <td>{{ team.route }}</td>
                <td>{{ team.created }}</td>
                <td class="row-actions">
                  <a tuiButton [routerLink]="['/teams', team.id]">Edit</a>
                  <button tuiButton type="button" (click)="deleteOne(team)">Delete</button>
                </td>
              </tr>
            }
          </tbody>
        </table>
      }
    </section>
  `,
  styles: [
    `
      .head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 1rem;
      }
      .actions {
        display: flex;
        gap: 0.5rem;
      }
      .muted {
        color: var(--tui-text-secondary, #999);
      }
      .table {
        width: 100%;
        border-collapse: collapse;
      }
      .table th,
      .table td {
        text-align: left;
        padding: 0.6rem 0.75rem;
        border-bottom: 1px solid var(--tui-border-normal, #eee);
      }
      .row-actions {
        display: flex;
        gap: 0.5rem;
        justify-content: flex-end;
      }
    `,
  ],
})
export class TeamsIndex implements OnInit {
  private readonly teamsService = inject(TeamsService);
  private readonly alerts = inject(TuiAlertService);

  protected readonly teams = signal<Team[]>([]);
  protected readonly loading = signal(false);
  protected readonly checked = signal<number[]>([]);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.teamsService.list().subscribe({
      next: (teams) => {
        this.teams.set(teams);
        this.loading.set(false);
      },
      error: (err) => {
        this.loading.set(false);
        this.notifyError(err);
      },
    });
  }

  protected isChecked(id: number): boolean {
    return this.checked().includes(id);
  }

  protected toggle(id: number): void {
    const current = this.checked();
    this.checked.set(current.includes(id) ? current.filter((x) => x !== id) : [...current, id]);
  }

  protected deleteOne(team: Team): void {
    this.teamsService.remove(team.id).subscribe({
      next: () => this.afterDelete(),
      error: (err) => this.notifyError(err),
    });
  }

  protected deleteChecked(): void {
    if (this.checked().length === 0) {
      return;
    }
    this.teamsService.removeMany(this.checked()).subscribe({
      next: () => this.afterDelete(),
      error: (err) => this.notifyError(err),
    });
  }

  private afterDelete(): void {
    this.checked.set([]);
    this.load();
    this.alerts.open('Deleted').subscribe();
  }

  private notifyError(err: { message?: string }): void {
    this.alerts.open(`Error: ${err?.message ?? 'request failed'}`).subscribe();
  }
}
