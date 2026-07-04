import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TuiButton, TuiTextfield } from '@taiga-ui/core';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule, TuiButton, TuiTextfield],
  template: `
    <div class="login-wrap">
      <form class="login-card" [formGroup]="form" (ngSubmit)="submit()">
        <h1>ServiceTech</h1>
        <p class="subtitle">Sign in to continue</p>

        <tui-textfield>
          <label tuiLabel>Email</label>
          <input tuiTextfield type="email" formControlName="email" autocomplete="username" />
        </tui-textfield>

        <tui-textfield>
          <label tuiLabel>Password</label>
          <input
            tuiTextfield
            type="password"
            formControlName="password"
            autocomplete="current-password"
          />
        </tui-textfield>

        @if (error()) {
          <p class="error">{{ error() }}</p>
        }

        <button tuiButton type="submit" [disabled]="loading()">
          {{ loading() ? 'Signing in…' : 'Sign in' }}
        </button>
      </form>
    </div>
  `,
  styles: [
    `
      .login-wrap {
        display: flex;
        align-items: center;
        justify-content: center;
        min-height: 100vh;
        padding: 1rem;
      }
      .login-card {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        width: 100%;
        max-width: 360px;
        padding: 2rem;
        border: 1px solid var(--tui-border-normal, #eaeaea);
        border-radius: 1rem;
      }
      h1 {
        margin: 0;
      }
      .subtitle {
        margin: 0;
        color: var(--tui-text-secondary, #666);
      }
      .error {
        color: var(--tui-status-negative, #d32f2f);
        margin: 0;
      }
    `,
  ],
})
export class Login {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
  });

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);
    const { email, password } = this.form.getRawValue();

    this.auth.login(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        void this.router.navigate(['/']);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(err?.error?.message ?? 'These credentials do not match our records.');
      },
    });
  }
}
