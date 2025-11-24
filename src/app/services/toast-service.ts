import {Injectable, signal, WritableSignal} from '@angular/core';
import {Toast} from '../common/interfaces';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly _toasts:WritableSignal <Toast[]> = signal<Toast[]>([]);
  readonly toasts = this._toasts.asReadonly();

  show(toast: Toast) {
    this._toasts.update((toasts) => [...toasts, toast]);
  }

  remove(toast: Toast) {
    this._toasts.update((toasts) => toasts.filter((t) => t !== toast));
  }

  clear() {
    this._toasts.set([]);
  }
}
