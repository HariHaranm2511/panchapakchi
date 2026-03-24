import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Platform } from 'ionic-angular';
import 'rxjs/add/operator/map';

import { AdMobPro } from '@ionic-native/admob-pro';

@Injectable()
export class AdmobproProvider {

	private _opt;
    private _admobid;

  	constructor(public http: HttpClient,platform: Platform,public admob:AdMobPro) {
    
      	this._admobid = {};

		if(platform.is('android')) {
			this._admobid = { // for Android
				banner: 'ca-app-pub-6096774805322416/7714917968',
				interstitial:'ca-app-pub-6096774805322416/4937367926'
			};
		}

		if(platform.is('ios')){
	    	this._admobid = { // for iOS
				banner:'ca-app-pub-6096774805322416/9298875646',
				interstitial:'ca-app-pub-6096774805322416/9922101295'
		    };
		} 
	   	this._opt = {
			position: this.admob.AD_POSITION.BOTTOM_CENTER,
			bgColor: 'black',
			isTesting: false,
   		};

	   	this.admob.setOptions(this._opt);     
	}

  

	showInterstitial(){
	  	if( !this.admob ) return false;
		this.admob.prepareInterstitial({
		    adId: this._admobid.interstitial,
		    autoShow: true
	   	});
		return true;
	}

    showBanner(){
	  	if( !this.admob ) return false;
		this.admob.createBanner({
		    adId: this._admobid.banner,
		    position: this.admob.AD_POSITION.BOTTOM_CENTER,
		    autoShow: true
		});
		return true;
    }

    removeBanner() {
    	this.admob.removeBanner();
    }
}
