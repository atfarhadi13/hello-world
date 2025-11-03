import { Component, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DOCUMENT, isPlatformBrowser, NgIf } from '@angular/common';
import { PLATFORM_ID } from '@angular/core';

import { CartDropdownComponent } from '../../cart/cart';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf, CartDropdownComponent],
  templateUrl: './header.html',
  styleUrls: ['./header.css']
})
export class HeaderComponent {
  private platformId = inject(PLATFORM_ID);
  private isBrowser = isPlatformBrowser(this.platformId);
  private doc = inject(DOCUMENT);

  theme = signal<'light' | 'dark'>('light');

  constructor() {
    if (this.isBrowser) {
      try {
        const saved = (globalThis as any)?.localStorage?.getItem('theme');
        if (saved === 'light' || saved === 'dark') this.theme.set(saved);
      } catch { /* ignore */ }
    }


    effect(() => {
      const val = this.theme();
      if (this.isBrowser) {
        try {
          (globalThis as any)?.localStorage?.setItem('theme', val);
          this.doc?.documentElement?.setAttribute('data-theme', val);
        } catch { /* ignore */ }
      }
    });
  }

  toggleTheme() {
    this.theme.update(t => (t === 'light' ? 'dark' : 'light'));
  }
}
