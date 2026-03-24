import { Component } from '@angular/core';
import { NavController, NavParams, App } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Validators, FormBuilder, FormGroup } from '@angular/forms';
import { Storage } from '@ionic/storage';
import { Http } from '@angular/http';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

import { TabsPage } from '../../pages/tabs/tabs';
import { Global } from '../../providers/global';

@Component({
  selector: 'page-name',
  templateUrl: 'name.html'
})
export class NamePage {

  private pageForm : FormGroup;

  constructor(public navCtrl: NavController, public navParams: NavParams, public global: Global, private formBuilder: FormBuilder, public http: Http, public storage: Storage, public appCtrl: App, public spinnerDialog:SpinnerDialog) {

    this.pageForm = this.formBuilder.group({
      userName: ['', Validators.compose([Validators.minLength(3), Validators.pattern('[a-zA-Z ]*'), Validators.required])]
    });

  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NamePage');
  }

  goToBirdPage() {

    if(this.global.isNetWork()) {

      this.spinnerDialog.show("", "Loading...");

      var birdName = this.global.findBirdByName(this.pageForm.value.userName);

      this.global.setUserName(this.pageForm.value.userName);
      this.global.setBirdName(birdName);
      this.global.setActionMethod('nameBased');

      this.http.get(this.global.getActionUrl(birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(60000).map(res => res.json()).subscribe(data => {

        this.global.setBirdActions(data.PanchaPakshi.Actions);

        this.global.updateUser({
          userId: this.pageForm.value.userName.toLowerCase() + "_namebased",
          userName: this.pageForm.value.userName,
          actionMethod: "nameBased",
          nakshatraName: "",
          activeInd: true,
          birdName: birdName
        }, result => {
          this.global.cancelAllLocalNotifications(result => {
             this.appCtrl.getRootNav().setRoot(TabsPage);
          }, error => {
            this.spinnerDialog.hide();
            alert(error);
          });
        }, error=> {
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


