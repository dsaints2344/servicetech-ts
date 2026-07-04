import { Injectable, computed, signal } from '@angular/core';
import { User } from '../models/user.model';

/**
 * Signal-based replacement for the original Vuex store (resources/js/store.js).
 * Holds the current user plus the dashboard layout flags.
 */
@Injectable({ providedIn: 'root' })
export class AppStore {
  /* User — mirrors the Vuex `user*` state, derived from the loaded User. */
  readonly user = signal<User | null>(null);
  readonly userName = computed(() => this.user()?.name ?? null);
  readonly userEmail = computed(() => this.user()?.email ?? null);
  readonly userAvatar = computed(() => this.user()?.avatar ?? null);
  readonly isAdmin = computed(() => this.user()?.isAdmin ?? false);

  /* Layout flags — mirror isNavBarVisible / isAsideVisible / etc. */
  readonly isNavBarVisible = signal(true);
  readonly isFooterBarVisible = signal(true);
  readonly isAsideVisible = signal(true);
  readonly isAsideMobileExpanded = signal(false);

  setUser(user: User | null): void {
    this.user.set(user);
  }

  /** Mirrors the asideMobileStateToggle mutation. */
  toggleAsideMobile(value?: boolean): void {
    const show = value ?? !this.isAsideMobileExpanded();
    this.isAsideMobileExpanded.set(show);
    document.documentElement.classList.toggle('has-aside-mobile-expanded', show);
  }
}
