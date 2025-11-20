import {Component, inject, OnInit, signal, WritableSignal} from '@angular/core';
import {ToyService} from '../../../services/toy-service';
import {Juguete, Juguetes} from '../../../common/interfaces';
import {RouterLink} from '@angular/router';
import {CurrencyPipe, NgClass} from '@angular/common';
import {NgbPagination} from '@ng-bootstrap/ng-bootstrap';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-toy-list',
  imports: [
    RouterLink,
    CurrencyPipe,
    NgClass,
    NgbPagination,
    FormsModule
  ],
  templateUrl: './toy-list.html',
  styleUrl: './toy-list.scss',
})
export class ToyList implements OnInit {
  private readonly toyService: ToyService = inject(ToyService);

  toyResponse?: Juguetes;
  toyList:WritableSignal< Juguete[]> = signal<Juguete[]>([]);
  currentPage: number = 1;
  protected search:WritableSignal<string> = signal('');
  noToysFound :string = "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwebinsider.com.br%2Fwp-content%2Fuploads%2F2019%2F01%2FErro-404-1-1-1024x645.jpg&f=1&nofb=1&ipt=a228e55dc07da9513278518c3906aa53f7a02a1d937be84c1511e7accb0509d6"
  show : boolean = true;
  ngOnInit(): void {
    this.loadToys();
  }

  private loadToys(page? : number) {
    this.toyService.getPaginationToys(this.currentPage).subscribe({
      next: value => {
        this.toyResponse = value.juguetes;
        this.toyList.set( value.juguetes.juguetes );
        console.log(value)
        this.show = true;
      },
      error: error => console.error(error)
    })
  }

  protected pageChange(event: number) {
    this.loadToys( event)
  }

  protected searchToys() {
    if(this.search() === ''){
      this.loadToys();
    }else {
      this.show = false;
    this.toyService.getToysByName(this.search()).subscribe({
      next: value => this.toyList.set(value),
      error: error => console.error(error)
    })
    }
  }
  removeToy(toy: Juguete) {
    if (confirm("Are you sure you want to delete the Toy: " + toy.nombre + "?")) {
      if (toy._id) {
        this.toyService.deleteToy(toy._id).subscribe({
          next: response => {
            console.log(response.message);
            this.loadToys();
          },
          error: err => console.error(err)
        })
      }
    }
  }

}
