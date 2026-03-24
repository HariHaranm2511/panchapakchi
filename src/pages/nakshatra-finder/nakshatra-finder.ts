import { Component } from '@angular/core';
import { NavController, NavParams, Events, App } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { Http } from '@angular/http';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

import { LocationSearchPage } from '../../pages/location-search/location-search';
import { TabsPage } from '../../pages/tabs/tabs';
import { Global } from '../../providers/global';

/*
  Generated class for the NakshatraFinder page.

  See http://ionicframework.com/docs/v2/components/#navigation for more info on
  Ionic pages and navigation.
*/
@Component({
  selector: 'page-nakshatra-finder',
  templateUrl: 'nakshatra-finder.html'
})
export class NakshatraFinderPage {

	private pageForm : FormGroup;
	
	constructor(public navCtrl: NavController, public navParams: NavParams, public global: Global, public http: Http, private formBuilder: FormBuilder, public events: Events, public appCtrl: App, public spinnerDialog:SpinnerDialog) {
		this.pageForm = this.formBuilder.group({
	      userName: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'), Validators.required])],
	      dataObBirth: ['', Validators.compose([Validators.required])],
	      timeObBirth: ['', Validators.compose([Validators.required])],
	      birthPlace: ['', Validators.compose([Validators.required])]
	    });

	    events.subscribe('updateLocationDetails', (val) => {
        	this.pageForm.patchValue({birthPlace: val});
	    });
	}

	ionViewDidLoad() {
		console.log('ionViewDidLoad NakshatraFinderPage');
	}

	goToLoactionSearch() {
		this.navCtrl.push(LocationSearchPage);
	}

	goToBirdPage() {

		if(this.global.isNetWork()) {

			this.spinnerDialog.show("", "Loading...");

			var birdName;
			var lat;
			var lon;
			var dateTime = this.global.getFormatedDate(this.pageForm.value.dataObBirth + " " + this.pageForm.value.timeObBirth);
			var nakshatraName;

			this.global.setUserName(this.pageForm.value.userName);
			this.global.setActionMethod('birthBased');

			var url = "https://maps.googleapis.com/maps/api/geocode/json?address=" + this.pageForm.value.birthPlace + "&key=" + this.global.getGoogleApiKey();

			this.http.get(url).map(res => res.json()).subscribe(data => {

				lat = data.results[0].geometry.location.lat;
				lon = data.results[0].geometry.location.lng;

				var url = "https://maps.googleapis.com/maps/api/timezone/json?location=" + lat + "," + lon + "&timestamp=" + Math.round(Date.now()/1000) + "&key=" + this.global.getGoogleApiKey();			

				this.http.get(url).map(res => res.json()).subscribe(data => {

					var url = "http://webservice.astroved.com/AstrovedPanchanga/PanchangaDetails.svc/" + btoa(lat) + "/" + btoa(lon) + "/" + btoa(dateTime) + "/" + btoa(data.timeZoneId) + '/json';

					this.http.get(url).timeout(60000).map(res => res.json()).subscribe(data => {

						nakshatraName = data.NakshatraList[0].Current.Name;

						this.global.setNakshatraName(nakshatraName);

						birdName = this.global.findBirdByBirth(nakshatraName, this.global.getMoonPhase(data.TithiList[0].Current.Phase));

					    this.global.setBirdName(birdName);

						 this.http.get(this.global.getActionUrl(birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(60000).map(res => res.json()).subscribe(data => {

						 	this.global.setBirdActions(data.PanchaPakshi.Actions);

						 	this.global.updateUser({
						 		userId: this.pageForm.value.userName.toLowerCase() + "_birthBased",
								userName: this.pageForm.value.userName,
								actionMethod: "birthBased",
								nakshatraName: nakshatraName,
								activeInd: true,
								birdName: birdName
							}, result => {
								this.global.cancelAllLocalNotifications(result => { 
									this.appCtrl.getRootNav().setRoot(TabsPage);
								}, error => {
									this.spinnerDialog.hide();
									alert(error);
								});
							}, error => {
								this.spinnerDialog.hide();
								alert(error);
							});
						}, (err) => {
							this.spinnerDialog.hide();
							alert(err);
						});
					}, (err) => {
						this.spinnerDialog.hide();
						alert(err);
					});
				}, (err) => {
					this.spinnerDialog.hide();
					alert(err);
				});
			}, (err) => {
				this.spinnerDialog.hide();
				alert(err);
			});
		} else {
			alert("No internet Connectivity!");
		}
	}
}
