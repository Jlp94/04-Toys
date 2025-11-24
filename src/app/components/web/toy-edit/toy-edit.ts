import {Component, inject, Input, OnInit} from '@angular/core';
import {ToyService} from '../../../services/toy-service';
import {Juguete} from '../../../common/interfaces';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {FormValidators} from '../../../validators/FormValidators';
import {CurrencyPipe, NgClass} from '@angular/common';
import {Toast} from '../../utils/toast/toast';
import {ToastService} from '../../../services/toast-service';

@Component({
  selector: 'app-toy-edit',
  imports: [
    CurrencyPipe,
    ReactiveFormsModule,
    NgClass,
    Toast
  ],
  templateUrl: './toy-edit.html',
  styleUrl: './toy-edit.scss',
})
export class ToyEdit implements OnInit {
  @Input('id') toyId!: string;
  private readonly toyService: ToyService = inject(ToyService);
  protected readonly toastService = inject(ToastService);
  private readonly formBuilder: FormBuilder = inject(FormBuilder);

  imgNotFound = 'https://ih1.redbubble.net/image.1861329778.2941/tst,small,845x845-pad,1000x1000,f8f8f8.jpg';
  formToy: FormGroup = this.formBuilder.group({
    _id: [''], // strings
    nombre: ['', [Validators.required,
      FormValidators.notOnlyWhiteSpace,
      Validators.minLength(2),
      FormValidators.notOnlyWhiteSpace,
      FormValidators.forbiddenNames(['sex', 'drug']),
      Validators.maxLength(200),
      Validators.maxLength(200)]], // strings
    imagen: ['', [ Validators.required ]], // strings
    categoria: ['', [Validators.required,
      FormValidators.notOnlyWhiteSpace,
      FormValidators.forbiddenNames(['sex', 'drug']),
      Validators.minLength(2),
      Validators.maxLength(200),
      Validators.maxLength(200)]], // strings
    edadMinima: [0, [Validators.required,
      Validators.min(0),
      Validators.max(18)]], //  number
    precio: [0, [Validators.required,
      Validators.min(0)]], // number

  })

  // GETTERS
  get nombre() : any {
    return this.formToy.get('nombre')
  }

  get categoria() : any {
    return this.formToy.get('categoria')
  }

  get imagen() : any {
    return this.formToy.get('imagen')
  }

  get edadMinima() : any {
    return this.formToy.get('edadMinima')
  }

  get precio() : any {
    return this.formToy.get('precio')
  }




  ngOnInit(): void {
    this.loadToy();
  }

  private loadToy() {
    if (this.toyId) {
      this.toyService.getOneToy(this.toyId).subscribe({
        next: value => {
          this.formToy.setValue(value);
          console.log(value)
        },
        error: error => console.error(error)
      })
    } else {
      this.formToy.reset()
      console.log(this.formToy.value)
    }
  }

  protected onSubmit() {
    if (this.toyId) {
      this.toyService.patchToy(this.formToy.value).subscribe({
        next: value => {
          this.showSuccess(value.message)
        },
        error: error => console.error(error)
      })
    }else {
      this.toyService.postToy(this.formToy.value).subscribe({
        next: value => {
          this.showSuccess(value.message)
        },
        error: error => console.error(error)
      })
    }
  }

  showSuccess( message : string) {
    this.toastService.show({ message, classname: 'bg-success text-light', delay: 3000 });
  }

}
