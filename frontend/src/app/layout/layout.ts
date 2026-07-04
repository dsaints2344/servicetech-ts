import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './navbar';
import { AsideMenu } from './aside-menu';
import { FooterBar } from './footer-bar';
import { AppStore } from '../core/state/app-store';
import { UserService } from '../core/services/user.service';

/** Authenticated dashboard shell — the Angular equivalent of App.vue. */
@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, Navbar, AsideMenu, FooterBar],
  template: `
    <div class="layout">
      <app-navbar />
      <div class="body">
        <app-aside-menu />
        <main class="main">
          <router-outlet />
        </main>
      </div>
      <app-footer-bar />
    </div>
  `,
  styles: [
    `
      .layout {
        display: flex;
        flex-direction: column;
        min-height: 100vh;
      }
      .body {
        display: flex;
        flex: 1;
      }
      .main {
        flex: 1;
        padding: 1.5rem;
      }
    `,
  ],
})
export class Layout implements OnInit {
  private readonly store = inject(AppStore);
  private readonly userService = inject(UserService);

  ngOnInit(): void {
    // Mirrors App.vue created(): load the current user into the store.
    this.userService.getCurrent().subscribe({
      next: (user) => this.store.setUser(user),
      error: () => {
        /* 401s are handled by the error interceptor */
      },
    });
  }
}
