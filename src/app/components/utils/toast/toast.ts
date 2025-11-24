import {Component, inject, TemplateRef} from '@angular/core';
import {NgbToast, NgbTooltip} from '@ng-bootstrap/ng-bootstrap';
import {ToastService} from '../../../services/toast-service';
import {NgTemplateOutlet} from '@angular/common';

@Component({
  selector: 'app-toast',
  imports: [
    NgbToast,
  ],
  templateUrl: './toast.html',
  host: { class: 'toast-container position-fixed top-50 start-50 translate-middle', style: 'z-index: 1200' },
  styleUrl: './toast.scss',
})
export class Toast {
  protected readonly toastService = inject(ToastService);

}
