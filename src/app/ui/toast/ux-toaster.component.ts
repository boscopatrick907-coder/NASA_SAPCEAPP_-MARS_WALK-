import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { UxToastService } from './ux-toast.service';

@Component({
  selector: 'app-ux-toaster',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="ux-toaster"
      aria-label="Notifications"
      aria-live="polite"
      aria-relevant="additions text"
    >
      @if (toast.toasts().length > 0) {
        <ol class="toast-list">
          @for (item of toast.toasts(); track item.id) {
            <li class="toast-item" [attr.data-kind]="item.kind">
              <span class="toast-dot" aria-hidden="true"></span>
              <span class="toast-msg">{{ item.message }}</span>
              <button
                type="button"
                class="toast-close"
                aria-label="Dismiss notification"
                (click)="toast.dismiss(item.id)"
              >
                ×
              </button>
            </li>
          }
        </ol>
      }
    </section>
  `,
  styles: `
    .ux-toaster {
      position: fixed;
      left: max(16px, var(--safe-left));
      bottom: max(16px, var(--safe-bottom));
      z-index: 1400;
      pointer-events: none;
      max-width: min(360px, calc(100vw - 32px));
    }
    .toast-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin: 0;
      padding: 0;
      list-style: none;
    }
    .toast-item {
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 10px 12px;
      border: 1px solid var(--border-control);
      border-radius: var(--radius-md);
      background: var(--bg-card);
      color: var(--text-primary);
      box-shadow: var(--shadow-float);
      font-size: var(--text-sm);
      line-height: 1.35;
      animation: ux-toast-in 160ms var(--ease-out) both;
      --dot: var(--science-cyan);
    }
    .toast-item[data-kind='success'] {
      --dot: var(--success-green);
    }
    .toast-item[data-kind='warning'] {
      --dot: var(--warning-amber);
    }
    .toast-item[data-kind='error'] {
      --dot: var(--error-red);
    }
    .toast-dot {
      width: 8px;
      height: 8px;
      flex-shrink: 0;
      border-radius: 50%;
      background: var(--dot);
    }
    .toast-msg {
      flex: 1;
      min-width: 0;
    }
    .toast-close {
      flex-shrink: 0;
      width: 24px;
      height: 24px;
      padding: 0;
      border: 0;
      border-radius: var(--radius-sm);
      background: transparent;
      color: var(--text-muted);
      font-size: 16px;
      line-height: 1;
      cursor: pointer;
      transition:
        color 150ms ease,
        background-color 150ms ease;
    }
    .toast-close:hover {
      color: var(--text-primary);
      background: var(--bg-card-hover);
    }
    .toast-close:focus-visible {
      outline: 2px solid var(--border-focus);
      outline-offset: 1px;
    }
    @keyframes ux-toast-in {
      from {
        opacity: 0;
        transform: translateY(8px) scale(0.98);
      }
      to {
        opacity: 1;
        transform: translateY(0) scale(1);
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .toast-item {
        animation: none;
      }
      .toast-close {
        transition: none;
      }
    }
  `,
})
export class UxToasterComponent {
  readonly toast = inject(UxToastService);
}
