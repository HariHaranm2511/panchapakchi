import { Injectable } from '@angular/core';
import { Http } from '@angular/http';
import 'rxjs/add/operator/map';
import { Storage } from '@ionic/storage';
import { ToastController,AlertController,LoadingController } from 'ionic-angular';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { LocalNotifications } from '@ionic-native/local-notifications';
import { TranslateService, DefaultLangChangeEvent, TranslationChangeEvent } from '@ngx-translate/core';

import * as moment from 'moment';
import * as momentTz from 'moment-timezone';

declare var navigator: any;


@Injectable()
export class Global {

	mjs = moment;
  	mzjs = momentTz;
	birdActions: any[];
	birdActionsFullDate = [];
	dailylist = [];
	birdActionUrl: string = "http://www.astroved.com/services/usermgmt.svc/GetPanchaPakshiDetails/";
	birdName: string;
	actionDate: string;
	myTimeZone: string;
	userName: string;
	names: any[];
	startTime;
	startDateTime;
	endDateTime;
	endTime;
	actionName;
	googleApiKey = "AIzaSyDRaFOnb0Ls8t05WrpQB2XXWZoqoP8ZUyg";
	nakshatraName;
	actionMethod;
	lat;
	lon;
	users;
	userChangedInd = false;
	notification;
	autoLocation = true;
	countries = [{"name":"Afghanistan","code":"AF"},{"name":"Åland Islands","code":"AX"},{"name":"Albania","code":"AL"},{"name":"Algeria","code":"DZ"},{"name":"American Samoa","code":"AS"},{"name":"AndorrA","code":"AD"},{"name":"Angola","code":"AO"},{"name":"Anguilla","code":"AI"},{"name":"Antarctica","code":"AQ"},{"name":"Antigua and Barbuda","code":"AG"},{"name":"Argentina","code":"AR"},{"name":"Armenia","code":"AM"},{"name":"Aruba","code":"AW"},{"name":"Australia","code":"AU"},{"name":"Austria","code":"AT"},{"name":"Azerbaijan","code":"AZ"},{"name":"Bahamas","code":"BS"},{"name":"Bahrain","code":"BH"},{"name":"Bangladesh","code":"BD"},{"name":"Barbados","code":"BB"},{"name":"Belarus","code":"BY"},{"name":"Belgium","code":"BE"},{"name":"Belize","code":"BZ"},{"name":"Benin","code":"BJ"},{"name":"Bermuda","code":"BM"},{"name":"Bhutan","code":"BT"},{"name":"Bolivia","code":"BO"},{"name":"Bosnia and Herzegovina","code":"BA"},{"name":"Botswana","code":"BW"},{"name":"Bouvet Island","code":"BV"},{"name":"Brazil","code":"BR"},{"name":"British Indian Ocean Territory","code":"IO"},{"name":"Brunei Darussalam","code":"BN"},{"name":"Bulgaria","code":"BG"},{"name":"Burkina Faso","code":"BF"},{"name":"Burundi","code":"BI"},{"name":"Cambodia","code":"KH"},{"name":"Cameroon","code":"CM"},{"name":"Canada","code":"CA"},{"name":"Cape Verde","code":"CV"},{"name":"Cayman Islands","code":"KY"},{"name":"Central African Republic","code":"CF"},{"name":"Chad","code":"TD"},{"name":"Chile","code":"CL"},{"name":"China","code":"CN"},{"name":"Christmas Island","code":"CX"},{"name":"Cocos (Keeling) Islands","code":"CC"},{"name":"Colombia","code":"CO"},{"name":"Comoros","code":"KM"},{"name":"Congo","code":"CG"},{"name":"Congo, The Democratic Republic of the","code":"CD"},{"name":"Cook Islands","code":"CK"},{"name":"Costa Rica","code":"CR"},{"name":"Cote D'Ivoire","code":"CI"},{"name":"Croatia","code":"HR"},{"name":"Cuba","code":"CU"},{"name":"Cyprus","code":"CY"},{"name":"Czech Republic","code":"CZ"},{"name":"Denmark","code":"DK"},{"name":"Djibouti","code":"DJ"},{"name":"Dominica","code":"DM"},{"name":"Dominican Republic","code":"DO"},{"name":"Ecuador","code":"EC"},{"name":"Egypt","code":"EG"},{"name":"El Salvador","code":"SV"},{"name":"Equatorial Guinea","code":"GQ"},{"name":"Eritrea","code":"ER"},{"name":"Estonia","code":"EE"},{"name":"Ethiopia","code":"ET"},{"name":"Falkland Islands (Malvinas)","code":"FK"},{"name":"Faroe Islands","code":"FO"},{"name":"Fiji","code":"FJ"},{"name":"Finland","code":"FI"},{"name":"France","code":"FR"},{"name":"French Guiana","code":"GF"},{"name":"French Polynesia","code":"PF"},{"name":"French Southern Territories","code":"TF"},{"name":"Gabon","code":"GA"},{"name":"Gambia","code":"GM"},{"name":"Georgia","code":"GE"},{"name":"Germany","code":"DE"},{"name":"Ghana","code":"GH"},{"name":"Gibraltar","code":"GI"},{"name":"Greece","code":"GR"},{"name":"Greenland","code":"GL"},{"name":"Grenada","code":"GD"},{"name":"Guadeloupe","code":"GP"},{"name":"Guam","code":"GU"},{"name":"Guatemala","code":"GT"},{"name":"Guernsey","code":"GG"},{"name":"Guinea","code":"GN"},{"name":"Guinea-Bissau","code":"GW"},{"name":"Guyana","code":"GY"},{"name":"Haiti","code":"HT"},{"name":"Heard Island and Mcdonald Islands","code":"HM"},{"name":"Holy See (Vatican City State)","code":"VA"},{"name":"Honduras","code":"HN"},{"name":"Hong Kong","code":"HK"},{"name":"Hungary","code":"HU"},{"name":"Iceland","code":"IS"},{"name":"India","code":"IN"},{"name":"Indonesia","code":"ID"},{"name":"Iran, Islamic Republic Of","code":"IR"},{"name":"Iraq","code":"IQ"},{"name":"Ireland","code":"IE"},{"name":"Isle of Man","code":"IM"},{"name":"Israel","code":"IL"},{"name":"Italy","code":"IT"},{"name":"Jamaica","code":"JM"},{"name":"Japan","code":"JP"},{"name":"Jersey","code":"JE"},{"name":"Jordan","code":"JO"},{"name":"Kazakhstan","code":"KZ"},{"name":"Kenya","code":"KE"},{"name":"Kiribati","code":"KI"},{"name":"Korea, Democratic People'S Republic of","code":"KP"},{"name":"Korea, Republic of","code":"KR"},{"name":"Kuwait","code":"KW"},{"name":"Kyrgyzstan","code":"KG"},{"name":"Lao People'S Democratic Republic","code":"LA"},{"name":"Latvia","code":"LV"},{"name":"Lebanon","code":"LB"},{"name":"Lesotho","code":"LS"},{"name":"Liberia","code":"LR"},{"name":"Libyan Arab Jamahiriya","code":"LY"},{"name":"Liechtenstein","code":"LI"},{"name":"Lithuania","code":"LT"},{"name":"Luxembourg","code":"LU"},{"name":"Macao","code":"MO"},{"name":"Macedonia, The Former Yugoslav Republic of","code":"MK"},{"name":"Madagascar","code":"MG"},{"name":"Malawi","code":"MW"},{"name":"Malaysia","code":"MY"},{"name":"Maldives","code":"MV"},{"name":"Mali","code":"ML"},{"name":"Malta","code":"MT"},{"name":"Marshall Islands","code":"MH"},{"name":"Martinique","code":"MQ"},{"name":"Mauritania","code":"MR"},{"name":"Mauritius","code":"MU"},{"name":"Mayotte","code":"YT"},{"name":"Mexico","code":"MX"},{"name":"Micronesia, Federated States of","code":"FM"},{"name":"Moldova, Republic of","code":"MD"},{"name":"Monaco","code":"MC"},{"name":"Mongolia","code":"MN"},{"name":"Montserrat","code":"MS"},{"name":"Morocco","code":"MA"},{"name":"Mozambique","code":"MZ"},{"name":"Myanmar","code":"MM"},{"name":"Namibia","code":"NA"},{"name":"Nauru","code":"NR"},{"name":"Nepal","code":"NP"},{"name":"Netherlands","code":"NL"},{"name":"Netherlands Antilles","code":"AN"},{"name":"New Caledonia","code":"NC"},{"name":"New Zealand","code":"NZ"},{"name":"Nicaragua","code":"NI"},{"name":"Niger","code":"NE"},{"name":"Nigeria","code":"NG"},{"name":"Niue","code":"NU"},{"name":"Norfolk Island","code":"NF"},{"name":"Northern Mariana Islands","code":"MP"},{"name":"Norway","code":"NO"},{"name":"Oman","code":"OM"},{"name":"Pakistan","code":"PK"},{"name":"Palau","code":"PW"},{"name":"Palestinian Territory, Occupied","code":"PS"},{"name":"Panama","code":"PA"},{"name":"Papua New Guinea","code":"PG"},{"name":"Paraguay","code":"PY"},{"name":"Peru","code":"PE"},{"name":"Philippines","code":"PH"},{"name":"Pitcairn","code":"PN"},{"name":"Poland","code":"PL"},{"name":"Portugal","code":"PT"},{"name":"Puerto Rico","code":"PR"},{"name":"Qatar","code":"QA"},{"name":"Reunion","code":"RE"},{"name":"Romania","code":"RO"},{"name":"Russian Federation","code":"RU"},{"name":"RWANDA","code":"RW"},{"name":"Saint Helena","code":"SH"},{"name":"Saint Kitts and Nevis","code":"KN"},{"name":"Saint Lucia","code":"LC"},{"name":"Saint Pierre and Miquelon","code":"PM"},{"name":"Saint Vincent and the Grenadines","code":"VC"},{"name":"Samoa","code":"WS"},{"name":"San Marino","code":"SM"},{"name":"Sao Tome and Principe","code":"ST"},{"name":"Saudi Arabia","code":"SA"},{"name":"Senegal","code":"SN"},{"name":"Serbia and Montenegro","code":"CS"},{"name":"Seychelles","code":"SC"},{"name":"Sierra Leone","code":"SL"},{"name":"Singapore","code":"SG"},{"name":"Slovakia","code":"SK"},{"name":"Slovenia","code":"SI"},{"name":"Solomon Islands","code":"SB"},{"name":"Somalia","code":"SO"},{"name":"South Africa","code":"ZA"},{"name":"South Georgia and the South Sandwich Islands","code":"GS"},{"name":"Spain","code":"ES"},{"name":"Sri Lanka","code":"LK"},{"name":"Sudan","code":"SD"},{"name":"Suriname","code":"SR"},{"name":"Svalbard and Jan Mayen","code":"SJ"},{"name":"Swaziland","code":"SZ"},{"name":"Sweden","code":"SE"},{"name":"Switzerland","code":"CH"},{"name":"Syrian Arab Republic","code":"SY"},{"name":"Taiwan, Province of China","code":"TW"},{"name":"Tajikistan","code":"TJ"},{"name":"Tanzania, United Republic of","code":"TZ"},{"name":"Thailand","code":"TH"},{"name":"Timor-Leste","code":"TL"},{"name":"Togo","code":"TG"},{"name":"Tokelau","code":"TK"},{"name":"Tonga","code":"TO"},{"name":"Trinidad and Tobago","code":"TT"},{"name":"Tunisia","code":"TN"},{"name":"Turkey","code":"TR"},{"name":"Turkmenistan","code":"TM"},{"name":"Turks and Caicos Islands","code":"TC"},{"name":"Tuvalu","code":"TV"},{"name":"Uganda","code":"UG"},{"name":"Ukraine","code":"UA"},{"name":"United Arab Emirates","code":"AE"},{"name":"United Kingdom","code":"GB"},{"name":"United States","code":"US"},{"name":"United States Minor Outlying Islands","code":"UM"},{"name":"Uruguay","code":"UY"},{"name":"Uzbekistan","code":"UZ"},{"name":"Vanuatu","code":"VU"},{"name":"Venezuela","code":"VE"},{"name":"Viet Nam","code":"VN"},{"name":"Virgin Islands, British","code":"VG"},{"name":"Virgin Islands, U.S.","code":"VI"},{"name":"Wallis and Futuna","code":"WF"},{"name":"Western Sahara","code":"EH"},{"name":"Yemen","code":"YE"},{"name":"Zambia","code":"ZM"},{"name":"Zimbabwe","code":"ZW"}];

	enhome: boolean = true;
	tmhome: boolean = false;
	enbirdtime: boolean = true;
	tmbirdtime: boolean = false;
	hibirdtime: boolean = false;

	startDate;
	enactiontime : boolean = true;
	hiactiontime : boolean = false;
	tmactiontime : boolean = false;
	enactionname: boolean = true;
	tmactionname : boolean = false;

	tmlhd : boolean = false;
	english : boolean = true;

	public deviceLocation;
	private url = "https://api.astroved.com/node/geo/";

	public defaultLanguage: string = 'english';
	
	constructor(public http: Http, public storage: Storage, public toastCtrl:ToastController,public spinnerDialog:SpinnerDialog, public localNotifications:LocalNotifications, public translate: TranslateService) {
		console.log('Hello Global Provider');
		this.deviceLocation = this.getDeviceLocation();
	}

	getDeviceLocation() {
	    return JSON.parse(localStorage.getItem("deviceLocation"));
	}

  	setDeviceLocation(location) {
    	this.deviceLocation = location;
    	localStorage.setItem("deviceLocation", JSON.stringify(location));
  	}

	getPlacePredictions(searchStr) {
		return new Promise((resolve, reject) => {
			if(this.isNetWork()) {
				this.http.get(this.url + searchStr).map(res => res.json()).subscribe(data => {
					resolve(data);
				}, error => {
					reject(error);
				});
			} else {
				let toast = this.toastCtrl.create({
					message: 'No internet connection',
					duration: 3000
				});
				toast.present();
				resolve([]);
			}
		});
	}

	languageselect(name) {
		if(name == 'tamil') {
			this.enhome = false;
			this.tmhome = true;
			this.enbirdtime = false;
			this.tmbirdtime = true;
			this.hibirdtime = false;
			this.enactiontime = false;
			this.hiactiontime = false;
			this.tmactiontime = true;
			this.enactionname = false;
			this.tmactionname = true;

			this.tmlhd = true;
			this.english = false;

		} else if(name == 'english') {
			this.enhome = true;
			this.tmhome = false;
			this.enbirdtime = true;
			this.tmbirdtime = false;
			this.hibirdtime = false;
			this.enactiontime = true;
			this.hiactiontime = false;
			this.tmactiontime = false;
			this.enactionname = true;
			this.tmactionname = false;

			this.tmlhd = false;
			this.english = true;


		} else if(name == 'hindi') {

			this.enbirdtime = false;
			this.tmbirdtime = false;
			this.hibirdtime = true;
			this.enactiontime = false;
			this.hiactiontime = true;
			this.tmactiontime = false;
			this.enactionname = true;
			this.tmactionname = false;

			this.tmlhd = true;
			this.english = false;

		}
		this.translate.setDefaultLang(name);
		localStorage.setItem('language',name);
	}
	isUserchanged() {
		return this.userChangedInd;
	}

	isNetWork() {
		return navigator.onLine;
	}

	setNotification(val) {
		this.notification = val;
	}
	getNotification() {
		return this.notification;
	}

	setUserChangedInd(val) {
		this.userChangedInd = val;
	}

	setDailyList(val) {
		this.dailylist = val;
	}

	getUsers() {
		return this.users;
	}

	setUsers(val) {
		this.users = val;
	}

	updateUser(userObj, callback, errorCallback) {
		this.storage.get('users').then((val) => {
			if(val == "" || val == null) {
				this.users = [];
				this.users.push(userObj);
			} else {
				if(!this.isUserExist(userObj)) {
					this.users.push(userObj);
				}
			}
			this.activateUser(userObj.userId);
			this.storage.set('users', JSON.stringify(this.users));
			callback();
		}, error => {
			errorCallback(error);
      	}); 
	}

	activateUser(userId) {
		for(let user of this.users) {
			if(user.userId == userId) {
				user.activeInd = true;
			} else {
				user.activeInd = false;
			}
		}
	}

	isUserExist(userObj) {
		for(let user of this.users) {
			if(user.userId == userObj.userId && user.actionMethod.toLowerCase() == userObj.actionMethod.toLowerCase()) {
				return true;
			}
		}
		return false;
	}

	setLatLon(lat,lon) {
		this.lat = lat;
		this.lon = lon;
	}

	getLatitude() {
		return this.lat;
	}

	getLongitude() {
		return this.lon;
	}

	setNakshatraName(val) {
		this.nakshatraName = val;
	}

	setActionMethod(val) {
		this.actionMethod = val;
	}

	getGoogleApiKey() {
		return this.googleApiKey;
	}

	setStartTime(val) {
		this.startTime = this.birdActions[val].StartTime;
		this.startDateTime = this.birdActionsFullDate[val].startDateTime;
	}

	setEndTime(val) {
		this.endTime = this.birdActions[val].EndTime;
		this.endDateTime = this.birdActionsFullDate[val].endDateTime
	}

	setActionName(val) {
		this.actionName = this.birdActions[val].Action;
	}

	getBirdActions() {
		return this.birdActions;
	}

	getBirdActions24() {
		return this.birdActionsFullDate;
	}

	setBirdActions(val) {
		this.birdActions = val;
		this.birdActionsFullDate = this.convertBirdAction24(this.birdActions, this.actionDate);
	}
	
	setBirdName(val) {
		this.birdName = val;
	}
	getBirdName() {
		return this.birdName;
	}

	setBirdActionDate(val) {
		this.actionDate = this.formatActionDate(val);
	}

	getBirdActionDate() {
		return this.actionDate;
	}

	getActionUrl(birdname, latitude, longitude, timezone, datetime) {
		return this.birdActionUrl + btoa(birdname) + '/' + btoa(latitude) + '/' + btoa(longitude) + '/' + btoa(timezone) + '/' + btoa(datetime);
	}

	setMyTimeZone(val) {
		this.myTimeZone = val;
	}

	getMyTimeZone() {
		return this.myTimeZone;
	}

	setUserName(val) {
		this.userName = val;
	}
	getUserName() {
		return this.userName;
	}

	getActiveUserId() {
		for(let user of this.users) {
			if(user.activeInd) {
				return user.userId;
			}
		}
	}

	setNameList(val) {
		this.names = val;
	}
	
	getNextAction(currentAction) {
		return this.birdActions[currentAction+1].Action;
	}

	getPreviousAction(currentAction) {
		return this.birdActions[currentAction-1].Action;
	}

	convertBirdAction24 (birdActions, actionDate) {
		var todayStart = new Date(actionDate);
		var todayEnd = new Date(actionDate);
		var startDateChangeInd =false;
		var endDateChangeInd =false;
		var tempBirdAction = [];
		
		for(let i=0; i<birdActions.length; i++) {
			
			var startDate
			var endDate;
			var obj;

			if(this.am_pm_to_hours(birdActions[i].StartTime)== 0) {
				if(!startDateChangeInd) {
					todayStart.setDate(todayStart.getDate()+1);
					startDateChangeInd = true;
				}
			}
			startDate = (todayStart.getMonth()+1) + "/" + todayStart.getDate() + "/" + todayStart.getFullYear() + " " + birdActions[i].StartTime;
			if(this.am_pm_to_hours(birdActions[i].EndTime)== 0) {
				if(!endDateChangeInd) {
					todayEnd.setDate(todayEnd.getDate()+1);
					endDateChangeInd = true;
				}
			} 
			endDate = (todayEnd.getMonth()+1) + "/" + todayEnd.getDate() + "/" + todayEnd.getFullYear() + " " + birdActions[i].EndTime;

			obj = {
				id: birdActions[i].Id,
				action: birdActions[i].Action,
				startTime: birdActions[i].StartTime,
				endTime: birdActions[i].EndTime,
				startDateTime: new Date(startDate),
				endDateTime: new Date(endDate)
			}
			
			tempBirdAction.push(obj);
		}
		return tempBirdAction;

	}

	getPendingActions() {
		var pendingActions = [];
		for(let actionCount = this.findCurrentActionTime(); actionCount < this.birdActionsFullDate.length; actionCount++) {
			pendingActions.push(this.birdActionsFullDate[actionCount]);
		}
		return pendingActions;
	}

	am_pm_to_hours(time) {
		var hours = Number(time.match(/^(\d+)/)[1]);
		var minutes = Number(time.match(/:(\d+)/)[1]);
		var AMPM = time.match(/\s(.*)$/)[1];
		if (AMPM == "PM" && hours < 12) hours = hours + 12;
		if (AMPM == "AM" && hours == 12) hours = hours - 12;
		var sHours = hours.toString();
		var sMinutes = minutes.toString();
		if (hours < 10) sHours = "0" + sHours;
		if (minutes < 10) sMinutes = "0" + sMinutes;
		return parseInt(sHours);
	}

	formatActionDate(val) {
		let dt = new Date(val);
		var months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
		var days = ["SUNDAY","MONDAY","TUESDAY","WEDNESDAY","THURSDAY","FRIDAY","SATURDAY"];
		var dd = dt.getDate();
		var dy = dt.getDay();
		var mm = dt.getMonth(); 
		var yyyy = dt.getFullYear();
		return (days[dy] + " " + months[mm] + " " + dd + ", " + yyyy);
		
	}

	getActiveActionDate(val) {
    	return this.birdActionsFullDate[val].startDateTime.toString();
  	}

	findCurrentActionTime() {
		var currentDate = new Date();
		for(var actionCount= 0; actionCount < this.birdActionsFullDate.length; actionCount++) {
			if(this.birdActionsFullDate[actionCount].startDateTime > currentDate && currentDate < this.birdActionsFullDate[actionCount].endDateTime) {
				return actionCount-1;
			}
		}
	}

	getCurrentDate() {
		var dt = new Date();
		var yyyy = dt.getFullYear().toString();
		var mm = "";
		var dd = "";
		var hr = "";
		var min = "";
		var sec = "";

		if (dt.getDate() < 10) { dd = "0" + dt.getDate().toString(); } else { dd = dt.getDate().toString() };
		if (dt.getMonth()+1 < 10) { mm = "0" + (dt.getMonth()+1).toString(); } else { mm = (dt.getMonth()+1).toString(); };
		if (dt.getHours() < 10) { hr = "0" + dt.getHours().toString(); } else { hr = dt.getHours().toString(); };
		if (dt.getMinutes() < 10) { min = "0" + dt.getMinutes().toString(); } else {  min = dt.getMinutes().toString(); };
		if (dt.getSeconds() < 10) { sec = "0" + dt.getSeconds().toString(); } else { sec = dt.getSeconds().toString(); };

		return (yyyy + "-" + mm + "-" + dd + "T" + hr + ":" + min + ":" + sec);
	}

	getFormatedDate(val) {
		try {
			val = val.replace(/-/g,"/");	
		} catch(e) {
			val = val;
		}
		
		var dt = new Date(val);
		var yyyy = dt.getFullYear().toString();
		var mm = "";
		var dd = "";
		var hr = "";
		var min = "";
		var sec = "";

		if (dt.getDate() < 10) { dd = "0" + dt.getDate().toString(); } else { dd = dt.getDate().toString() };
		if (dt.getMonth()+1 < 10) { mm = "0" + (dt.getMonth()+1).toString(); } else { mm = (dt.getMonth()+1).toString(); };
		if (dt.getHours() < 10) { hr = "0" + dt.getHours().toString(); } else { hr = dt.getHours().toString(); };
		if (dt.getMinutes() < 10) { min = "0" + dt.getMinutes().toString(); } else {  min = dt.getMinutes().toString(); };
		if (dt.getSeconds() < 10) { sec = "0" + dt.getSeconds().toString(); } else { sec = dt.getSeconds().toString(); };

		return (yyyy + "-" + mm + "-" + dd + "T" + hr + ":" + min + ":" + sec);
	}

	findBirdByName(val) {
		var birdName = "";
		for(let count=0; count<this.names.length; count++) {
			if(this.names[count].name == (val.slice(0,3)).toUpperCase()) {
				birdName = this.names[count].bird;
				break;
			}
		}
		return birdName;
	}

	findBirdByNakshatra(val) {
		var birdName = "";
		if (val == 'Ashwini' || val == 'Bharani' || val == 'Krittika' || val == 'Rohini' || val == 'Mrigasira') {
			birdName = 'Vulture';
		} else if (val == 'Ardra' || val == 'Punarvasu' || val == 'Pushya' || val == 'Ashlesha' || val == 'Magha' || val == 'PurvaPhalguni') {
			birdName = 'Owl';
		} else if (val == 'UttaraPhalguni' || val == 'Hasta' || val == 'Chitra' || val == 'Swati' || val == 'Vishakha') {
			birdName = 'Crow';
		} else if (val == 'Anuradha' || val == 'Jyeshta' || val == 'Mula' || val == 'PurvaAshadha' || val == 'UttaraAshadha') {
			birdName = 'Rooster';
		} else if (val == 'Shravana' || val == 'Dhanishta' || val == 'Shatabhishak' || val == 'PurvaBhadrapada' || val == 'UttaraBhadrapada' || val == 'Revati') {
			birdName = 'Peacock';
		}
		return birdName;
	}

	findBirdByBirth(val, phase) {
		var birdName = "";
		if(phase == "Waxing") {
			if (val == 'Ashwini' || val == 'Bharani' || val == 'Krittika' || val == 'Rohini' || val == 'Mrigasira') {
				birdName = 'Vulture';
			} else if (val == 'Ardra' || val == 'Punarvasu' || val == 'Pushya' || val == 'Ashlesha' || val == 'Magha' || val == 'PurvaPhalguni') {
				birdName = 'Owl';
			} else if (val == 'UttaraPhalguni' || val == 'Hasta' || val == 'Chitra' || val == 'Swati' || val == 'Vishakha') {
				birdName = 'Crow';
			} else if (val == 'Anuradha' || val == 'Jyeshta' || val == 'Mula' || val == 'PurvaAshadha' || val == 'UttaraAshadha') {
				birdName = 'Rooster';
			} else if (val == 'Shravana' || val == 'Dhanishta' || val == 'Shatabhishak' || val == 'PurvaBhadrapada' || val == 'UttaraBhadrapada' || val == 'Revati') {
				birdName = 'Peacock';
			}
		} else if(phase == "Waning") {
			if (val == 'Ashwini' || val == 'Bharani' || val == 'Krittika' || val == 'Rohini' || val == 'Mrigasira') {
				birdName = 'Peacock';
			} else if (val == 'Ardra' || val == 'Punarvasu' || val == 'Pushya' || val == 'Ashlesha' || val == 'Magha' || val == 'PurvaPhalguni') {
				birdName = 'Rooster';
			} else if (val == 'UttaraPhalguni' || val == 'Hasta' || val == 'Chitra' || val == 'Swati' || val == 'Vishakha') {
				birdName = 'Crow';
			} else if (val == 'Anuradha' || val == 'Jyeshta' || val == 'Mula' || val == 'PurvaAshadha' || val == 'UttaraAshadha') {
				birdName = 'Owl';
			} else if (val == 'Shravana' || val == 'Dhanishta' || val == 'Shatabhishak' || val == 'PurvaBhadrapada' || val == 'UttaraBhadrapada' || val == 'Revati') {
				birdName = 'Vulture';
			}
		}
		return birdName;
	}

	isCurrentDate(val) {
		var ctdt = new Date();
		var ctdtStr = "";
		var acdt = new Date(val);
		var acdtStr = "";
		ctdtStr = ctdt.getDate().toString() + "-" + (ctdt.getMonth() + 1).toString() + "-" + ctdt.getFullYear().toString();
		acdtStr = acdt.getDate().toString() + "-" + (acdt.getMonth() + 1).toString() + "-" + acdt.getFullYear().toString();

		if(ctdtStr == acdtStr) {
		  return true;
		}
		return false;
	}

	getMoonPhase(val) {
		var moonPhase = "";
		if(val.search("Waxing") != -1 || val == 'Full Moon') {
			moonPhase = "Waxing";
		} else if(val.search("Waning") != -1 || val == 'New Moon') {
			moonPhase = "Waning";
		}
		return moonPhase;
	}

	/************************************ Notification Component *********************************************/

	prepareNotificationInfo(notification, actions, actionDate) {
		var scheduledNotifications = {
			date: new Date(actionDate),
			data: []
		}

		for(let action of actions) {
			if(notification.action[action.action.toLowerCase()]) {
				if(action.startDateTime > new Date()) {
					scheduledNotifications.data.push({
						id: Math.floor((Math.random() * 10000) + 1),
						title: "Bird Action Time: " + action.action,
						text: action.startTime + " To " + action.endTime,
						at: new Date(action.startDateTime.toLocaleString()),
						icon: "res://ic_notification_48",
      					smallIcon: "res://ic_bird_notification"    
					});
				}
			}
		}
		return scheduledNotifications;
	}

	cancelAllLocalNotifications(callback, errorCallback) {
		this.localNotifications.cancelAll().then(() => {
			var notificationInfo = {
				activeInd : false,
				userId: this.getActiveUserId(),
				userName: this.getUserName(),
				action : {
					rule: false,
					walk: false,
					eat: false,
					sleep: false,
					die: false
				},
				data: []
			};
			this.setNotification(notificationInfo);
			this.storage.set('notification', JSON.stringify(notificationInfo));
			callback();
		}, error => {
			errorCallback(error);
		});
	}

	fetchActionsForNotification(dateVal, callback, errorCallback) {
		this.http.get(this.getActionUrl(this.getBirdName(), this.getLatitude(), this.getLongitude(), this.getMyTimeZone(), this.getFormatedDate(dateVal))).map(res => res.json()).subscribe(data => {
			if(data.PanchaPakshi != null) {
				callback(this.convertBirdAction24(data.PanchaPakshi.Actions, data.PanchaPakshi.Date));
			} else {
				errorCallback([]);
			}
		}, (err) => {
			this.spinnerDialog.hide();
			errorCallback([]);
		});
	}

	updateNotificationForNextThreeDays(callback, errorCallback) {
		this.localNotifications.cancelAll().then(() => {
			this.notification.data = [];
			var date = new Date();
			this.fetchActionsForNotification(date, result=> {
				this.notification.data.push(this.prepareNotificationInfo(this.notification, result, date));
				date.setDate(date.getDate()+1);
				this.fetchActionsForNotification(date, result=> {
					this.notification.data.push(this.prepareNotificationInfo(this.notification, result, date));
					date.setDate(date.getDate()+1);
					this.fetchActionsForNotification(date, result=> {
						this.notification.data.push(this.prepareNotificationInfo(this.notification, result, date));	
						var notificationList = [];				
						for(let days of this.notification.data) {
							for(let day of days.data) {
								notificationList.push(day);
							}
						}
						this.localNotifications.schedule(notificationList);
						this.storage.set('notification', JSON.stringify(this.notification)).then(() => {
							callback();
						}, error=> {
							errorCallback(error);
						});
					}, error=> {
						errorCallback(error);
					});
				}, error=> {
					errorCallback(error);
				});
			}, error=> {
				errorCallback(error);
			});
		}, error=> {
			errorCallback(error);
		});
	}

	backgroundNotificationUpdate() {
      	if(!this.notification.activeInd) {
  			if(this.notification.data[2].date < new Date()) {
  				this.updateNotificationForNextThreeDays(result => {
  					console.log("notification updated");
  				}, error=> {
					alert(error);
				});
  			}
		}
	}


	getDefaultLanguage() {
	    let userLang = localStorage.getItem("language");
	    if(userLang == null) {	    	
			this.enhome = true;
			this.tmhome = false;
			this.enbirdtime = true;
			this.tmbirdtime = false;
			this.hibirdtime = false;
			this.enactiontime = true;
			this.hiactiontime = false;
			this.tmactiontime = false;
			this.enactionname = true;
			this.tmactionname = false;

			this.tmlhd = false;
			this.english = true;
			this.defaultLanguage = 'english';

	    }else if(userLang == 'tamil') {
			this.enhome = false;
			this.tmhome = true;
			this.enbirdtime = false;
			this.tmbirdtime = true;
			this.hibirdtime = false;
			this.enactiontime = false;
			this.hiactiontime = false;
			this.tmactiontime = true;
			this.enactionname = false;
			this.tmactionname = true;

			this.tmlhd = true;
			this.english = false;
			this.defaultLanguage = userLang;
		} else if(userLang == 'english') {
			this.enhome = true;
			this.tmhome = false;
			this.enbirdtime = true;
			this.tmbirdtime = false;
			this.hibirdtime = false;
			this.enactiontime = true;
			this.hiactiontime = false;
			this.tmactiontime = false;
			this.enactionname = true;
			this.tmactionname = false;

			this.tmlhd = false;
			this.english = true;
			this.defaultLanguage = userLang;

		} else if(userLang == 'hindi') {

			this.enbirdtime = false;
			this.tmbirdtime = false;
			this.hibirdtime = true;
			this.enactiontime = false;
			this.hiactiontime = true;
			this.tmactiontime = false;
			this.enactionname = true;
			this.tmactionname = false;

			this.tmlhd = true;
			this.english = false;
			this.defaultLanguage = userLang;
		}
	    return this.defaultLanguage;
  }
}
