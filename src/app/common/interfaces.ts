import {TemplateRef} from '@angular/core';

export interface ToyApiResponse { // paginado
  juguetes: Juguetes
}

export interface Juguetes { // getAll
  info: Info
  juguetes: Juguete[]
}

export interface Info {
  total: number
  pages: number
}

export interface Juguete { // getOne -> Juguete  --  filtro por nombre -> Juguete[]
  _id: string
  nombre: string
  imagen: string
  categoria: string
  edadMinima: number
  precio: number
}

export interface ToyMessageResponse {
  message: string
  error: string
  statusCode: number
}

export interface Toast {
  message : string;
  classname?: string;
  delay?: number;
}
