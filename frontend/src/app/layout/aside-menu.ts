import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

/** Replaces the recursive Buefy AsideMenu with a flat Angular Router menu. */
@Component({
  selector: 'app-aside-menu',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="aside-menu">
      <p class="aside-title">General</p>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }"
          >Dashboard</a
        >
        <a routerLink="/teams/index" routerLinkActive="active">Teams</a>
      </nav>
    </aside>
  `,
  styles: [
    `
      .aside-menu {
        width: 220px;
        flex: 0 0 220px;
        padding: 1rem;
        border-right: 1px solid var(--tui-border-normal, #eaeaea);
      }
      .aside-title {
        text-transform: uppercase;
        font-size: 0.7rem;
        letter-spacing: 0.08em;
        color: var(--tui-text-secondary, #999);
        margin: 0 0 0.5rem;
      }
      nav {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      a {
        padding: 0.5rem 0.75rem;
        border-radius: 0.5rem;
        text-decoration: none;
        color: var(--tui-text-primary, #333);
      }
      a.active,
      a:hover {
        background: var(--tui-background-neutral-1, #f2f2f2);
      }
    `,
  ],
})
export class AsideMenu {}
