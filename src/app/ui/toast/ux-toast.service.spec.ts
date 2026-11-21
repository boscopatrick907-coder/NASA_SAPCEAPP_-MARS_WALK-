import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { MAP_LAYER_TOAST_ID, UxToastService } from './ux-toast.service';

describe('UxToastService', () => {
  let service: UxToastService;

  beforeEach(() => {
    vi.useFakeTimers();
    TestBed.configureTestingModule({});
    service = TestBed.inject(UxToastService);
    service.clear();
  });

  afterEach(() => {
    service.clear();
    vi.useRealTimers();
  });

  it('queues info, success, warning, and error toasts capped at 3 visible items', () => {
    service.info('Info notice');
    service.success('Route saved locally');
    service.warning('Caution');
    service.error('Import failed');

    expect(service.toasts().map((t) => [t.kind, t.message])).toEqual([
      ['success', 'Route saved locally'],
      ['warning', 'Caution'],
      ['error', 'Import failed'],
    ]);
  });

  it('deduplicates layer-toggle toasts in a single slot using MAP_LAYER_TOAST_ID', () => {
    service.info('Sulfates (CRISM) layer enabled', MAP_LAYER_TOAST_ID);
    service.info('Sulfates (CRISM) layer hidden', MAP_LAYER_TOAST_ID);

    expect(service.toasts()).toHaveLength(1);
    expect(service.toasts()[0]).toEqual({
      id: 'map-layer-toggle',
      kind: 'info',
      message: 'Sulfates (CRISM) layer hidden',
    });
  });

  it('auto-dismisses toasts after their duration and supports manual dismiss', () => {
    service.success('Mission JSON exported', 'export-1');
    expect(service.toasts()).toHaveLength(1);

    vi.advanceTimersByTime(3200);
    expect(service.toasts()).toHaveLength(0);

    service.info('Keep briefly', 'manual-1');
    service.dismiss('manual-1');
    expect(service.toasts()).toHaveLength(0);
  });
});
