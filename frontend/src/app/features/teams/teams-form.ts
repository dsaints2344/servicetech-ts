import { Component, effect, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiAlertService, TuiButton, TuiTextfield } from '@taiga-ui/core';
import { TeamsService } from '../../core/services/teams.service';
import { TeamPayload } from '../../core/models/team.model';

/** Create / edit a team — the Angular port of views/Teams/TeamsForm.vue. */
@Component({
  selector: 'app-teams-form',
  imports: [ReactiveFormsModule, RouterLink, TuiButton, TuiTextfield],
  template: `
    <section class="section">
      <h1 class="title">{{ id() ? 'Edit Team' : 'New Team' }}</h1>

      <form class="form-card" [formGroup]="form" (ngSubmit)="submit()">
        <tui-textfield>
          <label tuiLabel>Team Name</label>
          <input tuiTextfield formControlName="name" placeholder="e.g. Saman Kumara" />
        </tui-textfield>

        <tui-textfield>
          <label tuiLabel>Team Email</label>
          <input
            tuiTextfield
            type="email"
            formControlName="email"
            placeholder="e.g. abc@gmail.com"
          />
        </tui-textfield>

        <tui-textfield>
          <label tuiLabel>Team Telephone</label>
          <input tuiTextfield formControlName="telephone" placeholder="e.g. 0123456789" />
        </tui-textfield>

        <tui-textfield>
          <label tuiLabel>Joined date</label>
          <input tuiTextfield type="date" formControlName="joined_date" />
        </tui-textfield>

        <tui-textfield>
          <label tuiLabel>Team route</label>
          <input tuiTextfield formControlName="route" placeholder="e.g. route 53" />
        </tui-textfield>

        <div class="form-actions">
          <button tuiButton type="submit" [disabled]="saving()">Submit</button>
          <a tuiButton routerLink="/teams/new">New Team</a>
        </div>
      </form>
    </section>
  `,
  styles: [
    `
      .form-card {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        max-width: 480px;
        padding: 1.5rem;
        border: 1px solid var(--tui-border-normal, #eaeaea);
        border-radius: 1rem;
      }
      .form-actions {
        display: flex;
        gap: 0.5rem;
        margin-top: 0.5rem;
      }
    `,
  ],
})
export class TeamsForm {
  /** Bound from the `:id` route param via withComponentInputBinding(). */
  readonly id = input<string>();

  private readonly fb = inject(NonNullableFormBuilder);
  private readonly teamsService = inject(TeamsService);
  private readonly alerts = inject(TuiAlertService);
  private readonly router = inject(Router);

  protected readonly saving = signal(false);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    telephone: ['', [Validators.required]],
    route: ['', [Validators.required]],
    joined_date: [''],
  });

  constructor() {
    // Mirrors the Vue `watch: { id }` — (re)load or clear when the param changes.
    effect(() => {
      const id = this.id();
      if (id) {
        this.load(id);
      } else {
        this.form.reset();
      }
    });
  }

  private load(id: string): void {
    this.teamsService.get(id).subscribe({
      next: (team) => {
        this.form.patchValue({
          name: team.name ?? '',
          email: team.email ?? '',
          telephone: team.telephone ?? '',
          route: team.route ?? '',
          joined_date: team.joined_date ? team.joined_date.slice(0, 10) : '',
        });
      },
      error: (err) => this.notifyError(err),
    });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const payload = this.form.getRawValue() as TeamPayload;
    const id = this.id();
    this.saving.set(true);

    if (id) {
      this.teamsService.update(id, payload).subscribe({
        next: () => {
          this.saving.set(false);
          this.alerts.open('Updated').subscribe();
        },
        error: (err) => {
          this.saving.set(false);
          this.notifyError(err);
        },
      });
    } else {
      this.teamsService.create(payload).subscribe({
        next: (res) => {
          this.saving.set(false);
          this.alerts.open('Created').subscribe();
          void this.router.navigate(['/teams', res.data.id]);
        },
        error: (err) => {
          this.saving.set(false);
          this.notifyError(err);
        },
      });
    }
  }

  private notifyError(err: { message?: string }): void {
    this.alerts.open(`Error: ${err?.message ?? 'request failed'}`).subscribe();
  }
}
