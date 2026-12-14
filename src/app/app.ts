import { Component, computed, effect, signal } from '@angular/core';
import { translations } from './translations';

export type Language = 'en' | 'cs';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly lang = signal<Language>('en');
  readonly t = computed(() => translations[this.lang()]);

  constructor() {
    effect(() => {
      if (typeof document !== 'undefined') {
        document.documentElement.lang = this.lang();
      }
    });
  }

  setLang(newLang: Language) {
    this.lang.set(newLang);
  }

  splitTech(tech: string): string[] {
    return tech
      ? tech
          .split(',')
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
  }
}
