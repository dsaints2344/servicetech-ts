import { Component } from '@angular/core';

@Component({
  selector: 'app-footer-bar',
  template: `
    <footer class="footer-bar">
      <span><b>ServiceTech</b> &mdash; migrated to Angular + NestJS.</span>
    </footer>
  `,
  styles: [
    `
      .footer-bar {
        padding: 0.75rem 1.5rem;
        border-top: 1px solid var(--tui-border-normal, #eaeaea);
        font-size: 0.85rem;
        color: var(--tui-text-secondary, #666);
      }
    `,
  ],
})
export class FooterBar {}
