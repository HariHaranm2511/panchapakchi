import { Component } from '@angular/core';
import { AlertController, NavController, NavParams, ViewController, Events, Platform } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Http } from '@angular/http';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

import { Storage } from '@ionic/storage';

import { Global } from '../../providers/global';

@Component({
  selector: 'page-location',
  templateUrl: 'location.html',
})
export class LocationPage {

    pageInitizeInd: boolean = true;
    cities: any = [];
    locationDB: any = {
        city: '',
        lat: 0,
        lon: 0,
        timeZone: '',
        country: ''
    }
    autocompleteItems: any = [];
    autocomplete: any;

      constructor(public alertCtrl: AlertController, public navCtrl: NavController, public navParams: NavParams, public viewCtrl: ViewController, public events: Events, public global: Global, public http: Http, public spinnerDialog:SpinnerDialog, public storage: Storage, public platform: Platform) {
        this.storage.get('locationDB').then((db) => {
            if(db != null && db != "") {
                this.locationDB = db;
            }
            this.pageInitizeInd = false;
        });
      }

    ionViewDidLoad() {
        console.log('ionViewDidLoad Location');
    }

    setLocation() {
        this.spinnerDialog.show("", "Loading...");
        this.global.setLatLon(this.locationDB.lat, this.locationDB.lon);
        this.global.setMyTimeZone(this.locationDB.timeZone);
        this.http.get(this.global.getActionUrl(this.global.birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(60000).map(res => res.json()).subscribe(data => {
            this.storage.set('locationDB',this.locationDB);
            this.global.setBirdActions(data.PanchaPakshi.Actions);
            this.events.publish('showBirdPage');
            this.navCtrl.parent.select(0);
            this.spinnerDialog.hide();
            this.notificationRefresh();
        }, (err) => {
          this.spinnerDialog.hide();
          alert(err);
        });
    }

    notificationRefresh() {        
        if(this.platform.is('android')) {
            if(!this.global.notification.activeInd) {
                this.global.updateNotificationForNextThreeDays(result => {
                  console.log("notification updated");
                }, error=> {
                    alert(error);
                });                         
            }
        }
    }

    ngOnInit() { 
        this.autocompleteItems = [];
        this.autocomplete = {
            query: ''
        };
         if(localStorage.getItem("deviceLocation") != null) {
           this.autocompleteItems.push(this.global.getDeviceLocation());
        }
    }

    dismiss() {
        this.viewCtrl.dismiss();
    }

    chooseItem(item: any) {
        localStorage.setItem('isAppFirstTimeOpen',"true");
        this.global.setDeviceLocation(item);
        this.cities = [];
        this.locationDB.city = item.City;
        this.locationDB.lat = item.Latitude;
        this.locationDB.lon = item.Longitude;
        this.locationDB.timeZone = item.TimeZone;
        this.setLocation();
    }

    updateSearch() {

        if (this.autocomplete.query == '') {
            this.autocompleteItems = [];
            return;
        }
        let self = this;
        
        if(this.autocomplete.query.length >= 3) {
            this.global.getPlacePredictions(this.autocomplete.query).then((predictions: any) => {
                self.autocompleteItems = [];
                //self.autocompleteItems = predictions;
                for(let prediction of predictions) {
                    self.autocompleteItems.push(prediction);
                }
            });
        }
    }
}
