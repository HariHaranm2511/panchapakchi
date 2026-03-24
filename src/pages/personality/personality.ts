import { Component } from '@angular/core';
import { NavController, NavParams } from 'ionic-angular';

import { Global } from '../../providers/global';

@Component({
  selector: 'page-personality',
  templateUrl: 'personality.html',
})
export class PersonalityPage {

  constructor(public navCtrl: NavController, public navParams: NavParams, public global: Global) {
  }

  ionViewDidLoad() {
    console.log('ionViewDidLoad Personality');
  }

}
