import { Component } from '@angular/core';
import { NavController, NavParams, App } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { TabsPage } from '../../pages/tabs/tabs';
import { Global } from '../../providers/global';
import { Http } from '@angular/http';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

@Component({
  selector: 'page-choose-nakshatra',
  templateUrl: 'choose-nakshatra.html'
})
export class ChooseNakshatraPage {
	private pageForm : FormGroup;

	nakshatras;

	constructor(public navCtrl: NavController, public navParams: NavParams, public global: Global, public http: Http, private formBuilder: FormBuilder, public appCtrl: App, public spinnerDialog:SpinnerDialog) {
		
		this.pageForm = this.formBuilder.group({
	      userName: ['', Validators.compose([Validators.pattern('[a-zA-Z ]*'), Validators.required])],
	      nakshatras: ['', Validators.compose([Validators.required])]
	    });

	    this.nakshatras = [{text:"Ashwini"},{text:"Bharani"},{text:"Krittika"},{text:"Rohini"},{text:"Mrigasira"},{text:"Ardra"},{text:"Punarvasu"},{text:"Pushya"},{text:"Ashlesha"},{text:"Magha"},{text:"PurvaPhalguni"},{text:"UttaraPhalguni"},{text:"Hasta"},{text:"Chitra"},{text:"Swati"},{text:"Vishakha"},{text:"Anuradha"},{text:"Jyeshta"},{text:"Mula"},{text:"PurvaAshadha"},{text:"UttaraAshadha"},{text:"Shravana"},{text:"Dhanishta"},{text:"Shatabhishak"},{text:"PurvaBhadrapada"},{text:"UttaraBhadrapada"},{text:"Revati"}];

	}

	ionViewDidLoad() {
		console.log('ionViewDidLoad ChooseNakshatraPage');
	}

	goToBirdPage() {

		if(this.global.isNetWork()) {

			this.spinnerDialog.show("", "Loading...");

	    	var nakshatraName = this.pageForm.value.nakshatras;
		    var birdName = this.global.findBirdByNakshatra(nakshatraName);

		    this.global.setUserName(this.pageForm.value.userName);
		    this.global.setBirdName(birdName);
		    this.global.setActionMethod('nakshatraBased');
		    this.global.setNakshatraName(nakshatraName);	    

			this.http.get(this.global.getActionUrl(birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(60000).map(res => res.json()).subscribe(data => {

				this.global.setBirdActions(data.PanchaPakshi.Actions);

				this.global.updateUser({
					userId: this.pageForm.value.userName.toLowerCase() + "_nakshatrabased",
					userName: this.pageForm.value.userName,
					actionMethod: "nakshatraBased",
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
		} else {
			alert("No internet Connectivity!");
		}
	}
}
