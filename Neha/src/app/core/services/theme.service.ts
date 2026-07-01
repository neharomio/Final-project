import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'velvet_theme';
  private isLightThemeSubject = new BehaviorSubject<boolean>(false);
  isLightTheme$: Observable<boolean> = this.isLightThemeSubject.asObservable();

  constructor() {
    this.loadTheme();
  }

  private loadTheme(): void {
    try {
      const stored = localStorage.getItem(this.storageKey);
      const isLight = stored === 'light';
      this.isLightThemeSubject.next(isLight);
      this.applyTheme(isLight);
    } catch {
      this.isLightThemeSubject.next(false);
    }
  }

  toggleTheme(): void {
    const nextVal = !this.isLightThemeSubject.value;
    this.isLightThemeSubject.next(nextVal);
    this.applyTheme(nextVal);
    try {
      localStorage.setItem(this.storageKey, nextVal ? 'light' : 'dark');
    } catch (e) {
      console.error('Failed to store theme state', e);
    }
  }

  private applyTheme(isLight: boolean): void {
    if (typeof document !== 'undefined') {
      const body = document.body;
      if (isLight) {
        body.classList.add('light-theme');
      } else {
        body.classList.remove('light-theme');
      }
    }
  }

  isLight(): boolean {
    return this.isLightThemeSubject.value;
  }
}
