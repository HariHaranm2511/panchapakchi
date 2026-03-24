import { Component, ViewChild } from '@angular/core';
import { App, ActionSheetController, AlertController, Events, MenuController, Nav, Platform,ToastController } from 'ionic-angular';
import { Market } from '@ionic-native/market';
import { SocialSharing } from '@ionic-native/social-sharing';
import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { Http } from '@angular/http';
import 'rxjs/add/operator/retry';
import 'rxjs/add/operator/timeout';
import 'rxjs/add/operator/delay';
import 'rxjs/add/operator/map';

import { Storage } from '@ionic/storage';

import { NameList } from '../providers/name-list';
import { Global } from '../providers/global';
//import { AnalyticsProvider } from '../providers/analytics/analytics';
import { AdmobproProvider } from '../providers/admobpro/admobpro';
import { InappurchaseProvider } from '../providers/inapppurchase/inapppurchase';

import { AboutPage } from '../pages/about/about';
import { HomePage } from '../pages/home/home';
import { HowtousePage } from '../pages/howtouse/howtouse';
import { NotificationPage } from '../pages/notification/notification';
import { TabsPage } from '../pages/tabs/tabs';
import { UsersPage } from '../pages/users/users';
import { LocationSearchPage } from '../pages/location-search/location-search';

import { TranslateService } from '@ngx-translate/core';

@Component({
  templateUrl: 'app.html'
})
export class MyApp {
 
  /************************ VARIABLES ************************/
  @ViewChild(Nav) nav: Nav;
  rootPage:any;
  canExit:boolean = false;
  appUrl: any;
  otherAppsUrl: any;
  data1;
  shareComment = "Stay informed about the good/bad time of your day,Astroved's Panchapakshi APP. Download ";

  constructor(public menuCtrl: MenuController,
    public platform: Platform,
    public translate: TranslateService,
    public statusBar: StatusBar,
    public splashScreen: SplashScreen,
    public menu: MenuController,
    public actionSheetCtrl: ActionSheetController,
    public storage: Storage,
    public nameList: NameList,
    public global: Global, 
    public http: Http,
    public appCtrl: App, 
    public events: Events,
    public alertCtrl: AlertController, 
    public socialSharing: SocialSharing, 
    public market: Market,
    /*public analytics: AnalyticsProvider,*/
    public adMobPro: AdmobproProvider,
    public iap: InappurchaseProvider,
    public toastCtrl: ToastController) {
    platform.ready().then(() => {

      statusBar.styleDefault();

      setTimeout(() => {
        this.splashScreen.hide();
      },10000);

      if(this.platform.is('ios')) {
        this.appUrl = "https://itunes.apple.com/us/app/panchapakshi/id1240785415";
        this.otherAppsUrl = "https://itunes.apple.com/us/developer/astroved-com/id504271526";
      } else {
        this.appUrl = "https://play.google.com/store/apps/details?id=com.astroved.panchapakchi";
        this.otherAppsUrl = "https://play.google.com/store/search?q=astroved.com";
      }

      if(this.global.isNetWork()) {
        this.locationMode();
      } else {
        alert("No internet Connectivity!.");
        this.exitApp();
      }
       /********** language ********************/
/*
      translate.addLangs(["tamil","english","hindi"]);
      translate.setDefaultLang("english");
      let browserlang = translate.getBrowserLang();
      translate.use(browserlang.match(/tamil|english|hindi/) ? browserlang:"english");*/
      this.translate.setDefaultLang(this.global.getDefaultLanguage())

        // Admob
      if(this.global.isNetWork()) {
        this.iap.isProductActive("com.astroved.panchapakchinew.ads").then((res: any)=> {
          if(!res) {
            this.adMobPro.showBanner();
          }
        }, (error)=> {
        console.log(error);
        });
      }
     
      /************************ BackButton Register ************************/
      // Back Button Handler
      this.platform.registerBackButtonAction(() => {
        let nav = this.appCtrl.getRootNav();

        if(nav.canGoBack()) {
            nav.pop();
        } else {

          // App Exit     
          setTimeout(()=> {
            this.canExit = false;
            // Display Ads
            this.iap.isProductActive("com.astroved.panchapakchinew.ads").then((res: any)=> {
              if(!res) {
                this.adMobPro.showInterstitial();
              }
            }, (error)=> {
              console.log(error);
            });
          },5000);

          if(!this.canExit) {
            let toast = this.toastCtrl.create({
              message: 'Press the back button once again to close the application',
              duration: 3000,
              position: 'bottom'
            });
            this.canExit = true;
            toast.present();
          } else {
            //alert(this.canExit);
            this.exitApp();
          }
          
        }
      });

      /************************ ADD USER ************************/
      events.subscribe('openHomePage', () => {
        const ANIMATION = { animate: true, direction: 'back' };
        this.appCtrl.getRootNav().setRoot(HomePage, ANIMATION);
      });

      /************************ RESUME EVENT ************************/
      document.addEventListener('resume', () => {
        this.events.publish('refreshBirdAction');
        this.events.publish('refreshDailyList');
        if(this.platform.is('android')) {
          this.global.backgroundNotificationUpdate();
        }
      });
    });
  }
/******************** Language ABOUT share ****************/
  language(lang) {
    //this.translate.use(lang);
    //localStorage.setItem('language',lang);
    this.global.languageselect(lang);
    this.menuCtrl.close();
  }
  /******************** Location Mode ******************/
  locationMode() {
    this.storage.get('locationDB').then((locationDB) => {
      if(locationDB == null || locationDB == '') {
        if(localStorage.getItem('isappopen') == null || localStorage.getItem('isappopen') == ''){
          this.nav.push(LocationSearchPage);
          setTimeout(()=>{
            this.appLoad();
          },5000);
        }
      } else {
        this.global.autoLocation = false;
        this.manualLocationMode(locationDB);
      }
    });
  }

  manualLocationMode(locationDB) {
    this.global.setLatLon(locationDB.lat, locationDB.lon);
    this.global.setMyTimeZone(locationDB.timeZone);
    this.appLoad();
  }

  /************************ APP START ************************/
  appLoad() {
    this.http.get('data/name_data.json').map(res => res.json()).subscribe(data => {
      this.data1 = data.data;
      this.global.setNameList(this.data1);
    });
    this.global.setBirdActionDate(new Date());
    if(localStorage.getItem('location') == "true"){
      this.storage.ready().then(() => {
          this.storage.get('users').then((val) => {
              if(val == null || val == "") {
                  this.createStorage();
              } else {
                  this.loadUser(JSON.parse(val));
              }
          });
          if(this.platform.is('android')) {
            this.storage.get('notification').then((val) => {
                if(val != null) {
                    this.global.setNotification(JSON.parse(val));
                    this.global.backgroundNotificationUpdate();
                } else {
                    this.global.setNotification({
                        activeInd : false,
                        userId: "",
                        userName: "",
                        action : {
                            rule: false,
                            walk: false,
                            eat: false,
                            sleep: false,
                            die: false
                        },
                        data: []
                    });
                }
            });
          }
      });
    }
  }

  /******************** Loading Active User Info ****************/
  loadUser(users) {

    this.global.setUsers(users);

    if(users.length != 0) {

        for(let user of users) {
            if(user.activeInd) {
                
                this.global.setUserName(user.userName);
                this.global.setBirdName(user.birdName);
                this.global.setActionMethod(user.actionMethod);
                this.global.setNakshatraName(user.nakshatraName);

                this.http.get(this.global.getActionUrl(user.birdName, this.global.getLatitude(), this.global.getLongitude(), this.global.getMyTimeZone(), this.global.getCurrentDate())).timeout(10000).map(res => res.json()).subscribe(data => {

                    if(data.PanchaPakshi != null) {
                        this.global.setBirdActions(data.PanchaPakshi.Actions);
                        this.rootPage = TabsPage;
                    } else {
                        alert("Sorry, Unable to show bird actions. Plesase re-try.");
                        this.exitApp();
                    }

                }, (err) => {
                    alert("No internet connectivity.");
                    this.exitApp();
                });
                break;   
            }
        }
    } else {
        this.rootPage = HomePage;
    }
  }

  /********************** Exit App ********************/
  exitApp(){
      this.platform.exitApp();
  }

  /********************** Storage ********************/
  createStorage() {
    this.storage.set('users', "");
    this.global.setUsers([]);
    this.rootPage = HomePage;
  }

  /************************* Action Sheet *********************/
  presentActionSheet() {

    this.menu.close();

    let actionSheet = this.actionSheetCtrl.create({
      title: 'Share',
      cssClass: 'share-link-header',
      buttons: [{
          text: 'Fackbook',
          icon: 'logo-facebook',
          handler: () => {
            this.socialSharing.shareViaFacebook(this.shareComment + " : " + this.appUrl, "", "").then(() => {
                // Success!
            }).catch((err) => {
                if(this.platform.is('ios')) {
                  if(err != "cancelled") {
                    alert("Unable to find the application to perform this action.");
                  }
                } else {
                  alert("Unable to find the application to perform this action.");
                }
            });
          }
      },{
          text: 'Twitter',
          icon: 'logo-twitter',
          handler: () => {
            this.socialSharing.shareViaTwitter(this.shareComment + " : " + this.appUrl, "", "").then(() => {
                // Success!
            }).catch((err) => {
              if(this.platform.is('ios')) {
                if(err != "cancelled") {
                  alert("Unable to find the application to perform this action.");
                }
              } else {
                alert("Unable to find the application to perform this action.");
              }
            });
          }
      },{
          text: 'Mail',
          icon: 'mail',
          handler: () => {
            this.socialSharing.shareViaEmail(this.shareComment + " : " + this.appUrl, "Check out Astroved's Panchapakshi", []).then(() => {
                // Success!
            }).catch(() => {
                // Error!
            });
          }
      },{
          text: 'Whatsapp',
          icon: 'logo-whatsapp',
          handler: () => {
            this.socialSharing.canShareVia("whatsapp", "", "").then(() => {
              this.socialSharing.shareViaWhatsApp(this.shareComment + " : " + this.appUrl, "", "").then(() => {
                // Success!
              }).catch((err) => {
                  if(this.platform.is('ios')) {
                    if(err != "cancelled") {
                      alert("Unable to find the application to perform this action.");
                    }
                  }
              });  
            }).catch((err) => {
              alert("Unable to find the application to perform this action.");
            });
          }
      },{
          text: 'Rate',
          icon: 'star-half',
          handler: () => {
              this.market.open('com.astroved.panchapakchi');
          }
      },{
          text: 'Cancel',
          icon: 'close',
          role: 'cancel',
          handler: () => {
              console.log('Cancel clicked');
          }
      }]
    });
    actionSheet.present();
  }

  /************************ Add Users Page ************************/
  openUsersPage() {
    this.menu.close();
    this.nav.push(UsersPage);
  }

  /************************ Notification Page ************************/
  openNotificationPage() {
    this.menu.close();
    this.nav.push(NotificationPage);
  }

  /*********************** About Page *********************************/
  openAboutPage() {
    this.menu.close();
    this.nav.push(AboutPage);
  }
  
  /*************************** How to Use Page ************************/
  openHowtousePagePage() {
    this.menu.close();
    this.nav.push(HowtousePage);
  }

  /************************** Other App Page ***************************/
  openOtherAppsPagePage() {
    this.menu.close();
    window.location.href= this.otherAppsUrl;
  }

  /************************ Support Page *******************************/
  openSupportPagePage() {
    this.menu.close();
    window.location.href= "mailto:support@astroved.com?subject= Question about Panchapakshi";
  }

  /********************* Remove Ads *****************/
  removeAds() {
    this.iap.purchaseProduct("com.astroved.panchapakchinew.ads").then((data: any)=> {
        this.adMobPro.removeBanner();
      }, (error)=> {
        console.log(error);
    });
  }

}

