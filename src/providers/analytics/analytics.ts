import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { App, Platform } from 'ionic-angular';

import { AppVersion } from '@ionic-native/app-version';
//import { GoogleAnalytics } from '@ionic-native/google-analytics';

@Injectable()
export class AnalyticsProvider {

	//public analyticsId: string = "UA-45700583-1";

	constructor(public http: HttpClient, public appCtrl: App, public platform: Platform, public appVersion: AppVersion/*, public ga: GoogleAnalytics*/) {
		console.log('Hello AnalyticsProvider Provider');
		this.initializeAnalytics();
	}

	// Initiating Analytics and Auto Tracking Screens or Views
	initializeAnalytics() {
		/*this.platform.ready().then(() => {
			this.appVersion.getVersionNumber().then((version)=> { 
				this.ga.startTrackerWithId(this.analyticsId).then(() => {
					this.ga.setAppVersion(version).then((res: any) => {
						this.appCtrl.viewDidEnter.subscribe((evt) => {
							this.ga.trackView(evt.component.name);
						});
					});
				}).catch(e => console.log('!Oops, Failed to Track Analytics Info.', e));
			}, (error)=>{
				console.log(error);
			});
		});*/
	}

	// Tracking particular events such as downloads, mobile ad clicks, inapp-purchase, gadgets, Flash elements, AJAX embedded elements, video plays etc..
	// Parameter Info Category(text-required), action(text-required), label(text-optional), value(numeric-optional), newSession(boolean-optional)
	// E.g Category('Video'), action('Play'), label('Ganesha Mantra'), value(5)
	logAnalyticEvent(analyticInfo: any) {
		/*if(analyticInfo.category != undefined && analyticInfo.action != undefined && analyticInfo.label != undefined && analyticInfo.value != undefined && analyticInfo.newSession != undefined) {
			this.ga.trackEvent(analyticInfo.category, analyticInfo.action, analyticInfo.label, analyticInfo.value, analyticInfo.newSession);
		} else if(analyticInfo.category != undefined && analyticInfo.action != undefined && analyticInfo.label != undefined && analyticInfo.value != undefined) {
			this.ga.trackEvent(analyticInfo.category, analyticInfo.action, analyticInfo.label, analyticInfo.value);
		} else if(analyticInfo.category != undefined && analyticInfo.action != undefined && analyticInfo.label != undefined) {
			this.ga.trackEvent(analyticInfo.category, analyticInfo.action, analyticInfo.label);
		} else if(analyticInfo.category != undefined && analyticInfo.action != undefined) {
			this.ga.trackEvent(analyticInfo.category, analyticInfo.action);
		} else {
			console.log("Category and Action fields are required for analytics.")
		}*/
	}

}
