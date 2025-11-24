import {Component, inject, Input} from '@angular/core';
import {NgbActiveModal} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-modal-confirm',
  imports: [],
  templateUrl: './modal-confirm.html',
  styleUrl: './modal-confirm.scss',
})
export class ModalConfirm {
  @Input({required: true}) message!: string;
  protected readonly activeModal: NgbActiveModal = inject(NgbActiveModal);



}
