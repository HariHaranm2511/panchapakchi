import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

@Injectable()
export class GetPlacePredictionsProvider {

  constructor(public http: HttpClient) {
    console.log('Hello GetPlacePredictionsProvider Provider');
  }

  getPlacePredictions(searchStr) {
  	return new Promise((resolve, reject) => {
  		this.http.get('http://192.168.0.100:4000/api/geo/' + searchStr).subscribe(data => {
	      resolve(data);
	    }, error => {
	    	reject(error);
	    });
  	});
  }

}
