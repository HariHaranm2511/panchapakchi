import { Injectable } from '@angular/core';
import { Http } from '@angular/http';

/*
  Generated class for the NameList provider.

  See https://angular.io/docs/ts/latest/guide/dependency-injection.html
  for more info on providers and Angular 2 DI.
*/
@Injectable()
export class NameList {
  
  data;

  constructor(public http: Http) {
    console.log('Hello NameList Provider');
    this.http.get('data/name_data.json').map(res => res.json()).subscribe(data => {
      this.data = data;
    });
  }

  get() {
  	return this.data.data;
  }

}
