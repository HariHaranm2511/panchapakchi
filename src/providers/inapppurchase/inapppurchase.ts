import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

import { InAppPurchase } from '@ionic-native/in-app-purchase';

import { AdmobproProvider } from '../../providers/admobpro/admobpro';

@Injectable()
export class InappurchaseProvider {

	constructor(public http: HttpClient, public adMobPro: AdmobproProvider, public iap: InAppPurchase) {
		console.log('Hello InappurchaseProvider Provider');
	}

	purchaseProduct(productId: any) {
		return new Promise((resolve, reject) => {
			this.iap.getProducts([productId]).then((products) => {
				this.iap.subscribe(products[0].productId).then((data: any) => {
					this.iap.consume(data.type, data.receipt, data.signature);
					resolve(data);
				}).catch((err) => {
					reject(err);
				});
			}).catch((err) => {
				reject(err);
			});
		});
	}

	isProductActive(productId: any) {
		return new Promise((resolve, reject) => {
			this.iap.getProducts([productId]).then((products) => {
				this.iap.restorePurchases().then((data: any) => {
					let productStatus = false;
					for(let product of data) {
						if(product.productId == productId) {
							productStatus = true;
							break;
						}
					}
					resolve(productStatus);
				}).catch((err) => {
					reject(err);
				});
			}).catch((err) => {
				reject(err);
			});
		});
	}
}
