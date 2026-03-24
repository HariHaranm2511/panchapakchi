import { Component } from '@angular/core';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Storage } from '@ionic/storage';
import { NavController, NavParams, Events } from 'ionic-angular';
import { Http } from '@angular/http';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

import { Global } from '../../providers/global';
import { AddUserPage } from '../../pages/add-user/add-user';


@Component({
  selector: 'page-users',
  templateUrl: 'users.html'
})
export class UsersPage {

  users;
  selectedUser;

  constructor(public navCtrl: NavController, public navParams: NavParams, public storage: Storage, public global: Global, public http: Http, public events: Events, public spinnerDialog:SpinnerDialog) {
  		this.users = this.global.getUsers();
      this.selectedUser = this.global.getActiveUserId();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad UsersPage');
  }

  goToHomePage() {
  	//this.events.publish('openHomePage');
    this.navCtrl.push(AddUserPage);
  }

  userChanged(myEvent) {
    if(this.global.isNetWork()) {
      for(let user of this.users) {
        if(user.userId == this.selectedUser) {
            
          this.global.setUserName(user.userName);
          this.global.setBirdName(user.birdName);
          this.global.setActionMethod(user.actionMethod);
          this.global.setNakshatraName(user.nakshatraName);

          this.spinnerDialog.show("", "Loading...");

          this.http.get(this.global.getActionUrl(user.birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(60000).map(res => res.json()).subscribe(data => {

            this.global.setUserChangedInd(true);
            this.global.setBirdActions(data.PanchaPakshi.Actions);
            
            this.global.updateUser(user, result => {
              this.global.cancelAllLocalNotifications(result => { 
                 //this.navCtrl.parent.select(0);
                 this.spinnerDialog.hide();
                 this.events.publish('showBirdPage');
                 this.navCtrl.pop();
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
          break;   
        }
      }
    } else {
      alert("No internet Connectivity!");
    }
  }

  deleteUser(user) {
    for(let userCout = 0; userCout < this.users.length; userCout++) {
      if(this.users[userCout] == user) {
        this.users.splice(userCout, 1);
        this.storage.set('users', JSON.stringify(this.users));
        break;
      }
    }
  }
}
