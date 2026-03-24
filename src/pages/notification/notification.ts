import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { LocalNotifications } from '@ionic-native/local-notifications';
import { Storage } from '@ionic/storage';

import { Global } from '../../providers/global';


@Component({
  selector: 'page-notification',
  templateUrl: 'notification.html'
})
export class NotificationPage {
  
  notification;
  pageLoadInd = true;

  constructor(public navCtrl: NavController, public navParams: NavParams, public global: Global, public storage: Storage, public spinnerDialog:SpinnerDialog, public localNotifications:LocalNotifications) {
    this.notification = this.global.getNotification();
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad NotificationPage');
  }

  setNotification() {
    if(this.global.isNetWork()) {
      this.spinnerDialog.show("", "Loading...");
      this.global.updateNotificationForNextThreeDays(result => {
        alert("Notification Configured Successfully!");
        this.spinnerDialog.hide();
        this.navCtrl.pop();
      }, error => {
        this.spinnerDialog.hide();
      });
    } else {
      alert("No internet Connectivity!");
    }
  }

  onNotificationStatusChange() {
    if(!this.pageLoadInd) {
      if(this.global.notification.activeInd) {
        this.spinnerDialog.show("", "Loading...");
        this.global.updateNotificationForNextThreeDays(result => {
          alert("Notification Configured Successfully!");
          this.spinnerDialog.hide();
          this.navCtrl.pop();
        }, error => {
          this.spinnerDialog.hide();
        });
      } else {
        this.localNotifications.cancelAll().then(() => {
          this.storage.set('notification', JSON.stringify(this.global.getNotification()));
        });
      }
      this.pageLoadInd = false;
    }
  }

}
