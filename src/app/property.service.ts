import { HttpClient } from '@angular/common/http';
import { ArrayType } from '@angular/compiler';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Property } from './property';

@Injectable({
  providedIn: 'root'
})
export class PropertyService {
  private apiServerUrl = '';

  constructor(private http: HttpClient) { }

  public getAllProperties(): Observable<Array<Property>> {
    return this.http.get<Array<Property>>(`${this.apiServerUrl}`)
  }
}
