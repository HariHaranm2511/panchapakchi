import { NgModule, ErrorHandler } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { IonicApp, IonicModule, IonicErrorHandler } from 'ionic-angular';
import { HttpModule } from '@angular/http';
import { MyApp } from './app.component';

import { AddUserPage } from '../pages/add-user/add-user';
import { AboutPage } from '../pages/about/about';
import { BirdPage } from '../pages/bird/bird';
import { ChooseNakshatraPage } from '../pages/choose-nakshatra/choose-nakshatra';
import { DaylistPage } from '../pages/daylist/daylist';
import { HomePage } from '../pages/home/home';
import { HowtousePage } from '../pages/howtouse/howtouse';
import { LocationSearchPage } from '../pages/location-search/location-search';
import { LocationPage } from '../pages/location/location';
import { NakshatraFinderPage } from '../pages/nakshatra-finder/nakshatra-finder';
import { NamePage } from '../pages/name/name';
import { NotificationPage } from '../pages/notification/notification';
import { PersonalityPage } from '../pages/personality/personality';
import { TabsPage } from '../pages/tabs/tabs';
import { UsersPage } from '../pages/users/users';

import { StatusBar } from '@ionic-native/status-bar';
import { SplashScreen } from '@ionic-native/splash-screen';
import { IonicStorageModule } from '@ionic/storage';
import { SpinnerDialog } from '@ionic-native/spinner-dialog';
import { Market } from '@ionic-native/market';
import { SocialSharing } from '@ionic-native/social-sharing';
import { DatePicker } from '@ionic-native/date-picker';
import { LocalNotifications } from '@ionic-native/local-notifications';
import { AdMobPro } from '@ionic-native/admob-pro';
import { AppVersion } from '@ionic-native/app-version';
import { Device } from '@ionic-native/device';
import { AppRate } from '@ionic-native/app-rate';
import { InAppPurchase } from '@ionic-native/in-app-purchase';
import { GoogleAnalytics } from '@ionic-native/google-analytics';

import { Global } from '../providers/global';
import { NameList } from '../providers/name-list';
import { GetPlacePredictionsProvider } from '../providers/get-place-predictions';
import { AnalyticsProvider } from '../providers/analytics/analytics';
import { AdmobproProvider } from '../providers/admobpro/admobpro';
import { InappurchaseProvider } from '../providers/inapppurchase/inapppurchase';

import { TranslateModule, TranslateLoader } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';

import { HttpClientModule, HttpClient } from '@angular/common/http';
import { MomentModule } from 'angular2-moment';

export function createTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http, 'assets/language/', '.json');
}



@NgModule({
  declarations: [
    MyApp,
    AddUserPage,
    AboutPage,
    BirdPage,
    ChooseNakshatraPage,
    DaylistPage,
    HomePage,
    HowtousePage,
    LocationSearchPage,
    LocationPage,
    NakshatraFinderPage,
    NamePage,
    NotificationPage,
    PersonalityPage,
    TabsPage,
    UsersPage
  ],
  imports: [
    BrowserModule,
    HttpModule,
    HttpClientModule,
    MomentModule,
    IonicModule.forRoot(MyApp),
    IonicStorageModule.forRoot(),
    TranslateModule.forRoot({
      loader: {
        provide: TranslateLoader,
        useFactory: (createTranslateLoader),
        deps: [HttpClient]
      }
    })
    
  ],
  bootstrap: [IonicApp],
  entryComponents: [
    MyApp,
    AddUserPage,
    AboutPage,
    BirdPage,
    ChooseNakshatraPage,
    DaylistPage,
    HomePage,
    HowtousePage,
    LocationSearchPage,
    LocationPage,
    NakshatraFinderPage,
    NamePage,
    NotificationPage,
    PersonalityPage,
    TabsPage,
    UsersPage
  ],
  providers: [
    StatusBar,
    SplashScreen,
    IonicStorageModule,
    SpinnerDialog,
    Market,
    SocialSharing,
    DatePicker,
    AppVersion,
    Device,
    AppRate,
    LocalNotifications,
    AdMobPro,
    Global,
    NameList,
    GoogleAnalytics,
    InAppPurchase,
    GetPlacePredictionsProvider,
    AnalyticsProvider,
    AdmobproProvider,
    InappurchaseProvider,
    {provide: ErrorHandler, useClass: IonicErrorHandler}
  ]
})
export class AppModule {}
