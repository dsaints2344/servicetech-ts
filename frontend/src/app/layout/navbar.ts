import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';
import { AppStore } from '../core/state/app-store';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  imports: [TuiButton],
  template: `
    <nav class="navbar">
      <div class="brand">ServiceTech</div>
      <div class="end">
        @if (store.userAvatar(); as avatar) {
          <img class="avatar" [src]="avatar" alt="avatar" />
        }
        <span class="name">{{ store.userName() ?? 'Guest' }}</span>
        <button tuiButton type="button" (click)="logout()">Log out</button>
      </div>
    </nav>
  `,
  styles: [
    `
      .navbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 1.5rem;
        border-bottom: 1px solid var(--tui-border-normal, #eaeaea);
      }
      .brand {
        font-weight: 700;
        font-size: 1.1rem;
      }
      .end {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .avatar {
        width: 32px;
        height: 32px;
        border-radius: 50%;
      }
      .name {
        color: var(--tui-text-secondary, #666);
      }
    `,
  ],
})
export class Navbar {
  protected readonly store = inject(AppStore);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  logout(): void {
    this.auth.logout();
    void this.router.navigate(['/login']);
  }
}
