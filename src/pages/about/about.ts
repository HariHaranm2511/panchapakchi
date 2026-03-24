import { Component } from '@angular/core';
import { NavController } from 'ionic-angular';
import { Global } from '../../providers/global';

@Component({
  selector: 'page-about',
  templateUrl: 'about.html'
})
export class AboutPage {

  constructor(public navCtrl: NavController,public global: Global) {

  }

  astrovedLinkClick() {
	window.location.href = 'http://www.astroved.com';
  }

}
