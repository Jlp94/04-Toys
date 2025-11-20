import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Juguete, Juguetes, ToyMessageResponse, ToyApiResponse} from '../common/interfaces';

@Injectable({
  providedIn: 'root',
})
export class ToyService {
  private readonly http: HttpClient = inject(HttpClient);
  private readonly baseUrl = 'https://api-juguetes.vercel.app/api/v2/juguete/';
  private readonly types = {
    allToys: 'alljuguetes',
    pageToy: 'juguetes?page=',
    oneToy: 'juguete/',
    insertToy: 'juguetes',
    nameToy: 'jugueteByName/',
    updateToy: 'update/',
    deleteToy: 'delete/',
  };

  getAllToys( ):Observable<Juguetes> {
    return this.http.get<Juguetes>( this.baseUrl+this.types.allToys );
  }
  getPaginationToys( page : number ):Observable<ToyApiResponse> {
    return this.http.get<ToyApiResponse>( this.baseUrl+this.types.pageToy + page );
  }
  getOneToy( id : string):Observable<Juguete> {
    return this.http.get<Juguete>( this.baseUrl + this.types.oneToy+ id );
  }
  getToysByName( name : string):Observable<Juguete[]> {
    return this.http.get<Juguete[]>( this.baseUrl + this.types.nameToy + name );
  }
  postToy( toy: Juguete ):Observable<ToyMessageResponse> {
    return this.http.post<ToyMessageResponse>( this.baseUrl + this.types.insertToy, toy );
  }
  patchToy(toy: Juguete ):Observable<ToyMessageResponse> {
    return this.http.patch<ToyMessageResponse>( this.baseUrl +this.types.updateToy + toy._id, toy );
  }
  deleteToy( id:string):Observable<ToyMessageResponse> {
    return this.http.delete<ToyMessageResponse>( this.baseUrl + this.types.deleteToy + id );
  }


}
