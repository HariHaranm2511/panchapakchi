import { Component, ViewChild } from '@angular/core';
import { NavController, NavParams, Events } from 'ionic-angular';
import { Slides } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { DatePicker } from '@ionic-native/date-picker';
import { Http } from '@angular/http';

import { Global } from '../../providers/global';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

@Component({
  selector: 'page-bird',
  templateUrl: 'bird.html'
})

export class BirdPage {
  

  @ViewChild(Slides) slides: Slides;
  mjs = moment;
  mzjs = momentTz;
  nextAction: string;
  previousAction: string;
  isCurrentDate = true;
  isCurrentTime = true;
  sTime1;
  sTime;

  constructor(public navCtrl: NavController, public navParams: NavParams, public events: Events, public global: Global, public http: Http, public spinnerDialog:SpinnerDialog, public datePicker:DatePicker) {
      this.spinnerDialog.hide();
      events.subscribe('showActionDetails', (index) => {
        this.slides.slideTo(index);
        this.global.setStartTime(index);
        this.global.setEndTime(index);
        this.global.setActionName(index);
        this.slides.initialSlide = index;
        this.checkSlide();
      });

      events.subscribe('refreshBirdAction', () => {
        this.checkSlide();
      });
  }

  findTime1(val):boolean {
    var a = new Date(val);
    var b = a.getHours();

      if(b < 6 ){
        this.sTime1 ="सवेरे";
      }  else if (b < 12) {
          this.sTime1 = "सुबह";
      } else if (b < 16) {
           this.sTime1 = "दोपहर";
      } else if(b < 19) {
           this.sTime1 = "शाम";
      } else if (b < 24) {
          this.sTime1 = "रात";

      }
      return true;
  }

  findTime(val):boolean {
    var x = new Date(val);
    var y = x.getHours();
    if(y < 6 ){
        this.sTime ="அதிகாலை";
      }  else if (y < 12) {
          this.sTime = "காலை";
      } else if (y < 16) {
           this.sTime = "மதியம்";
      } else if(y < 19) {
           this.sTime = "மாலை";
      } else if (y < 24) {
          this.sTime = "இரவு";

      }
   return true;
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad BirdPage');
    this.slides.spaceBetween = 5;
    this.slides.autoHeight = true;
    var index = this.global.findCurrentActionTime();
    this.global.setStartTime(index);
    this.global.setEndTime(index);
    this.global.setActionName(index);
    this.slides.initialSlide = index;
  }

  ionViewDidEnter() {
    if(this.global.isUserchanged()) {
      this.goToCurrentTime();
      this.global.setUserChangedInd(false);
      this.isCurrentTime = true;
    } else {
      this.checkSlide();
    }
  }

  checkSlide() {
    if(this.global.isCurrentDate(this.global.getBirdActionDate())) { 
      if(this.global.findCurrentActionTime() != this.slides.getActiveIndex()) {
        this.isCurrentTime = false;
      } else {
        this.isCurrentTime = true;
      }
    }
  }

  goToCurrentDate() {
    this.fetchActions(new Date());
  }

  goToCurrentTime() {
    this.slides.slideTo(this.global.findCurrentActionTime());
  }

  slideChanged() {

    if(this.slides.length() != this.slides.getActiveIndex()) {

      let currentIndex = this.slides.getActiveIndex();
      
      this.global.setBirdActionDate(this.global.getActiveActionDate(currentIndex));

      this.global.setStartTime(currentIndex);
      this.global.setEndTime(currentIndex);
      this.global.setActionName(currentIndex);
      
      if(!this.slides.isEnd()) {
        this.nextAction = this.global.getNextAction(currentIndex);
      } 
      
      if(!this.slides.isBeginning()) {
        this.previousAction = this.global.getPreviousAction(currentIndex);
      }

      this.checkSlide();

    }
  }

  actionDateChange() {

    this.datePicker.show({
      date: new Date(),
      mode: 'date',
      minDate: new Date()
    }).then(date => {
        this.fetchActions(date);
    },
      err => console.log('Error occurred while getting date: ' + err)
    );
  }

  fetchActions(dateVal) {
    if(this.global.isNetWork()) {
      this.spinnerDialog.show("", "Loading...");

      this.http.get(this.global.getActionUrl(this.global.birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getFormatedDate(new Date(dateVal)))).map(res => res.json()).subscribe(data => {

        this.global.setBirdActionDate(data.PanchaPakshi.Date);
        this.global.setBirdActions(data.PanchaPakshi.Actions);

        if(this.global.isCurrentDate(data.PanchaPakshi.Date)) {
          this.isCurrentDate = true;
          this.slides.slideTo(this.global.findCurrentActionTime());
        } else {
          this.isCurrentDate = false;
          this.slides.slideTo(0);
        }
        this.spinnerDialog.hide();
      }, (err) => {
        this.spinnerDialog.hide();
        alert(err);
      });
    } else {
      alert("No internet Connectivity!");
    }
  }
}
