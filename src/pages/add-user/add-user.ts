import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { NamePage } from '../../pages/name/name';
import { ChooseNakshatraPage } from '../../pages/choose-nakshatra/choose-nakshatra';
import { NakshatraFinderPage } from '../../pages/nakshatra-finder/nakshatra-finder';
import { Global } from '../../providers/global';

@Component({
  selector: 'page-add-user',
  templateUrl: 'add-user.html',
})
export class AddUserPage {
	
	serviceType;

	constructor(public navCtrl: NavController,public global:Global) {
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

