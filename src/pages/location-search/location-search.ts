import { Component, OnInit } from '@angular/core';
import { NavController, NavParams, ViewController, Events, Platform } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Http } from '@angular/http';

//import { GetPlacePredictionsProvider } from '../../providers/get-place-predictions';
import { HomePage } from '../../pages/home/home';
import { Global } from '../../providers/global';
import { Storage } from '@ionic/storage';

declare var google: any;

@Component({
    selector: 'page-location-search',
      templateUrl: 'location-search.html'
})
export class LocationSearchPage implements OnInit{

    autocompleteItems: any;
    autocomplete: any;
    cities: any = [];
    locationDB: any = {
        city: '',
        lat: 0,
        lon: 0,
        timeZone: '',
        country: ''
    }

    constructor(public viewCtrl: ViewController,public global:Global , public storage: Storage,public events: Events, public navCtrl: NavController) { 
        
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
        if(localStorage.getItem('isappopen') == null || localStorage.getItem('isappopen') == ''){
            localStorage.setItem('isappopen','true');
            localStorage.setItem('location','true');
            this.global.setDeviceLocation(item);
            this.cities = [];
            this.locationDB.city = item.City;
            this.locationDB.lat = item.Latitude;
            this.locationDB.lon = item.Longitude;
            this.locationDB.timeZone = item.TimeZone;
            this.setLocation();
            this.navCtrl.push(HomePage);
        }
        else{
            this.events.publish('updateLocationDetails',item.City +','+ item.StateorProvince +','+ item.Country );
            //this.viewCtrl.dismiss(item);
            this.navCtrl.pop();
        }
        
    }

    setLocation() {
        this.global.setLatLon(this.locationDB.lat, this.locationDB.lon);
        this.global.setMyTimeZone(this.locationDB.timeZone);
        this.storage.set('locationDB',this.locationDB);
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
