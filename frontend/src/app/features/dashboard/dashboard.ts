import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';
import { TeamsService } from '../../core/services/teams.service';
import { AppStore } from '../../core/state/app-store';

/** Dashboard landing — the Angular equivalent of views/Home.vue. */
@Component({
  selector: 'app-dashboard',
  imports: [RouterLink, TuiButton],
  template: `
    <section class="section">
      <h1 class="title">Dashboard</h1>
      <p class="welcome">Welcome back, {{ store.userName() ?? 'technician' }}.</p>

      <div class="card">
        <div class="card-head">
          <h2>Teams</h2>
          <a tuiButton routerLink="/teams/index">View all</a>
        </div>
        <p class="big-number">{{ teamCount() }}</p>
        <p class="muted">teams registered</p>
      </div>
    </section>
  `,
  styles: [
    `
      .welcome {
        color: var(--tui-text-secondary, #666);
      }
      .card {
        margin-top: 1.5rem;
        max-width: 320px;
        padding: 1.25rem;
        border: 1px solid var(--tui-border-normal, #eaeaea);
        border-radius: 1rem;
      }
      .card-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
      }
      .card-head h2 {
        margin: 0;
        font-size: 1rem;
      }
      .big-number {
        font-size: 2.5rem;
        font-weight: 700;
        margin: 0.5rem 0 0;
      }
      .muted {
        margin: 0;
        color: var(--tui-text-secondary, #999);
      }
    `,
  ],
})
export class Dashboard implements OnInit {
  protected readonly store = inject(AppStore);
  private readonly teamsService = inject(TeamsService);
  protected readonly teamCount = signal(0);

  ngOnInit(): void {
    this.teamsService.list().subscribe({
      next: (teams) => this.teamCount.set(teams.length),
      error: () => {
        /* handled by interceptor */
      },
    });
  }
}
