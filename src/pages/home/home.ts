import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { NamePage } from '../../pages/name/name';
import { ChooseNakshatraPage } from '../../pages/choose-nakshatra/choose-nakshatra';
import { NakshatraFinderPage } from '../../pages/nakshatra-finder/nakshatra-finder';
import { SplashScreen } from '@ionic-native/splash-screen';

import { Global } from '../../providers/global';

@Component({
  selector: 'page-home',
  templateUrl: 'home.html'
})
export class HomePage {
	
	serviceType;

	constructor(public navCtrl: NavController, public splashScreen:SplashScreen,public global: Global) {
		this.splashScreen.hide();
		this.serviceType = "birthBased";
	}

	nextPage(serviceType) {
		if(serviceType == "nameBased") {
			this.navCtrl.push(NamePage);
		} else if (serviceType == "nakshatraBased") {
			this.navCtrl.push(ChooseNakshatraPage);
		} else if (serviceType == "birthBased") {
			this.navCtrl.push(NakshatraFinderPage);
		}
	}
}
