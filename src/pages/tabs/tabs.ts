import { Component, ViewChild } from '@angular/core';
import { Events, Tabs } from 'ionic-angular';

import { BirdPage } from '../../pages/bird/bird';
import { DaylistPage } from '../../pages/daylist/daylist';
import { PersonalityPage } from '../../pages/personality/personality';
import { LocationPage } from '../../pages/location/location';


@Component({
  templateUrl: 'tabs.html'
})
export class TabsPage {

	@ViewChild('myTabs') tabRef: Tabs;

	tab1Root: any = BirdPage;
	tab2Root: any = DaylistPage;
	tab3Root: any = PersonalityPage;
	tab4Root: any = LocationPage;
	constructor(public events: Events) {
		events.subscribe('showBirdPage', () => {
			setTimeout(()=>{
				this.tabRef.select(0);	
			}, 400);
		});
	}
}
