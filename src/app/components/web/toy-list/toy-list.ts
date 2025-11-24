import {Component, inject, OnInit, signal, Type, WritableSignal} from '@angular/core';
import {ToyService} from '../../../services/toy-service';
import {Juguete, Juguetes} from '../../../common/interfaces';
import {RouterLink} from '@angular/router';
import {CurrencyPipe, NgClass} from '@angular/common';
import {NgbActiveModal, NgbModal, NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {FormsModule} from '@angular/forms';
import {ToastService} from '../../../services/toast-service';
import {Toast} from '../../utils/toast/toast';
import {ModalConfirm} from '../../utils/modal-confirm/modal-confirm';

@Component({
  selector: 'app-toy-list',
  imports: [
    RouterLink,
    CurrencyPipe,
    NgClass,
    NgbPagination,
    FormsModule,
    Toast,
  ],
  templateUrl: './toy-list.html',
  styleUrl: './toy-list.scss',
})
export class ToyList implements OnInit {
  private readonly toyService: ToyService = inject(ToyService);
  protected readonly toastService = inject(ToastService);
  private readonly modalService: NgbModal = inject(NgbModal);

  toyResponse?: Juguetes;
  toyList: WritableSignal<Juguete[]> = signal<Juguete[]>([]);
  currentPage: number = 1;
  protected search: WritableSignal<string> = signal('');
  noToysFound: string = "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwebinsider.com.br%2Fwp-content%2Fuploads%2F2019%2F01%2FErro-404-1-1-1024x645.jpg&f=1&nofb=1&ipt=a228e55dc07da9513278518c3906aa53f7a02a1d937be84c1511e7accb0509d6"
  imgNotFound = 'https://ih1.redbubble.net/image.1861329778.2941/tst,small,845x845-pad,1000x1000,f8f8f8.jpg';
  showPagination: boolean = true;

  ngOnInit(): void {
    this.loadToys();
  }

  private loadToys() {
    this.toyService.getPaginationToys(this.currentPage).subscribe({
      next: value => {
        this.toyResponse = value.juguetes;
        this.toyList.set(value.juguetes.juguetes);
        console.log(value)
        this.showPagination = true;
      },
      error: error => console.error(error)
    })
  }

  protected pageChange(event: number) {
    this.loadToys()
  }

  protected searchToys() {
    if (this.search() === '') {
      this.loadToys();
    } else {
      this.showPagination = false;
      this.toyService.getToysByName(this.search()).subscribe({
        next: value => this.toyList.set(value),
        error: error => console.error(error)
      })
    }
  }

  removeToy(toy: Juguete) {

    const modalRef = this.modalService.open(ModalConfirm , { centered: true, backdrop: 'static', keyboard: false });

    modalRef.componentInstance.message = "Are you sure you want to delete the Toy: " + toy.nombre + "?"

    modalRef.result.then(
      (result) => { //  RESUELTO (RESOLVE): Se llama cuando el modal se cierra con 'close' (Botón SÍ)
        if (result === true) { // La variable 'result' contendrá el valor pasado a .close() (que es 'true')
          if (toy._id) {
            this.toyService.deleteToy(toy._id).subscribe({
              next: response => {
                this.showDanger(response.message)
                this.loadToys();
              },
              error: err => console.error(err)
            })
          }
        }
      },
      (reason) => {  // RECHAZADO (REJECT): Se llama cuando el modal se cierra con 'dismiss' (Botón NO, Escape, Click fuera)
        console.log(`NO. Acción cancelada por el usuario o al presionar No. Razón: ${reason}`);  // La variable 'reason' contendrá el valor pasado a .dismiss() (que es 'false' o 'Cancelado')
      }
    );

  }

  showDanger(message: string) {
    this.toastService.show({message, classname: 'bg-danger text-light', delay: 3000});
  }

  ngOnDestroy(): void {
    this.toastService.clear();
  }
}
