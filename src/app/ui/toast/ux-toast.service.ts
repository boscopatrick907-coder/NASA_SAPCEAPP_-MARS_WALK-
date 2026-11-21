import { Injectable, signal } from '@angular/core';

export type UxToastKind = 'info' | 'success' | 'warning' | 'error';

export interface UxToastItem {
  readonly id: string;
  readonly kind: UxToastKind;
  readonly message: string;
}

export const MAP_LAYER_TOAST_ID = 'map-layer-toggle';

const MAX_VISIBLE_TOASTS = 3;
const DEFAULT_DURATION_MS = 3200;
const ERROR_DURATION_MS = 4500;

@Injectable({
  providedIn: 'root',
})
export class UxToastService {
  private readonly _toasts = signal<readonly UxToastItem[]>([]);
  readonly toasts = this._toasts.asReadonly();

  private readonly timers = new Map<string, ReturnType<typeof setTimeout>>();
  private seq = 0;

  info(message: string, id?: string | number): void {
    this.push('info', message, id);
  }

  success(message: string, id?: string | number): void {
    this.push('success', message, id);
  }

  warning(message: string, id?: string | number): void {
    this.push('warning', message, id);
  }

  error(message: string, id?: string | number): void {
    this.push('error', message, id);
  }

  dismiss(id: string): void {
    this.clearTimer(id);
    this._toasts.update((list) => list.filter((item) => item.id !== id));
  }

  clear(): void {
    for (const id of this.timers.keys()) {
      this.clearTimer(id);
    }
    this._toasts.set([]);
  }

  private push(kind: UxToastKind, message: string, id?: string | number): void {
    if (typeof document === 'undefined') return;
    const key = id !== undefined ? String(id) : `ux-toast-${++this.seq}`;
    const nextItem: UxToastItem = { id: key, kind, message };

    this._toasts.update((list) => {
      const idx = list.findIndex((item) => item.id === key);
      if (idx !== -1) {
        const updated = [...list];
        updated[idx] = nextItem;
        return updated;
      }
      const appended = [...list, nextItem];
      if (appended.length > MAX_VISIBLE_TOASTS) {
        const dropped = appended.slice(0, appended.length - MAX_VISIBLE_TOASTS);
        for (const item of dropped) this.clearTimer(item.id);
        return appended.slice(-MAX_VISIBLE_TOASTS);
      }
      return appended;
    });

    this.clearTimer(key);
    const duration = kind === 'error' ? ERROR_DURATION_MS : DEFAULT_DURATION_MS;
    this.timers.set(
      key,
      setTimeout(() => this.dismiss(key), duration),
    );
  }

  private clearTimer(id: string): void {
    const timer = this.timers.get(id);
    if (timer !== undefined) {
      clearTimeout(timer);
      this.timers.delete(id);
    }
  }
}
