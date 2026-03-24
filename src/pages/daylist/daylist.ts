import { Component } from '@angular/core';
import { NavController, NavParams, Events} from 'ionic-angular';

import { Global } from '../../providers/global';
import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

@Component({
  selector: 'page-daylist',
  templateUrl: 'daylist.html'
})
export class DaylistPage {  

  mjs = moment;
  mzjs = momentTz;
  sTime1;
  sTime;
  
  constructor(public navCtrl: NavController, public navParams: NavParams, public events: Events, public global: Global) {
    events.subscribe('refreshDailyList', () => {
      this.refreshDailyList();
    });
  }
  hiactiontime(val):boolean {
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
  tmactionstime(val): boolean {
    var e = new Date(val);
    var c = e.getHours();

      if(c < 6 ){
        this.sTime ="அதிகாலை";
      }  else if (c < 12) {
          this.sTime = "காலை";
      } else if (c < 16) {
           this.sTime = "மதியம்";
      } else if(c < 19) {
           this.sTime = "மாலை";
      } else if (c < 24) {
          this.sTime = "இரவு";

      }
    return true;
  }
  ionViewDidLoad() {
    console.log('ionViewDidLoad DaylistPage');
  }

  ionViewDidEnter() {
    this.refreshDailyList();
  }

  refreshDailyList() {
    if(this.global.isCurrentDate(this.global.getBirdActionDate())) { 
      this.global.setDailyList(this.global.getPendingActions());
    } else {
      this.global.setDailyList(this.global.getBirdActions24());
    }
  }

  actionSelected(action) {
    this.events.publish('showActionDetails',action.id-1);
    this.navCtrl.parent.select(0);
  }
}
