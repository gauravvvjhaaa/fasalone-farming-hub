import emblem from '@/assets/fasalone-field-emblem.png.asset.json';
import splash from './01-brand/splash-sprout-illustration.png.asset.json';
import farmer from './02-dashboard/farmer-character.png.asset.json';
import dashboardField from './02-dashboard/haryana-farming-hero.png.asset.json';
import mandiStall from './04-mandi/mandi-finder-stall.png.asset.json';
import mandiMarket from './04-mandi/mandi-market-wide.png.asset.json';
import cropDoctor from './05-crop-doctor/crop-doctor-icon.png.asset.json';
import cropHealth from './05-crop-doctor/crop-health-leaves.png.asset.json';
import cropUpload from './05-crop-doctor/crop-image-upload.png.asset.json';
import cloudy from './06-weather/cloudy.png.asset.json';
import lightning from './06-weather/partly-cloudy-lightning.png.asset.json';
import rainy from './06-weather/rainy.png.asset.json';
import storm from './06-weather/storm.png.asset.json';
import sunny from './06-weather/sunny.png.asset.json';
import maize from './07-crops/maize.png.asset.json';
import mustard from './07-crops/mustard.png.asset.json';
import paddy from './07-crops/paddy.png.asset.json';
import wheatBundle from './07-crops/wheat-bundle.png.asset.json';
import wheat from './07-crops/wheat.png.asset.json';
import schemesBuilding from './08-government-schemes/government-schemes-building.png.asset.json';
import support from './09-support-notifications/help-support-headset.png.asset.json';
import notificationBell from './09-support-notifications/notification-bell.png.asset.json';

export const fasaloneAssets = {
  emblem: emblem.url,
  splash: splash.url,
  farmer: farmer.url,
  dashboardField: dashboardField.url,
  mandiStall: mandiStall.url,
  mandiMarket: mandiMarket.url,
  cropDoctor: cropDoctor.url,
  cropHealth: cropHealth.url,
  cropUpload: cropUpload.url,
  weather: { cloudy: cloudy.url, lightning: lightning.url, rainy: rainy.url, storm: storm.url, sunny: sunny.url },
  crops: { maize: maize.url, mustard: mustard.url, paddy: paddy.url, wheatBundle: wheatBundle.url, wheat: wheat.url },
  schemesBuilding: schemesBuilding.url,
  support: support.url,
  notificationBell: notificationBell.url,
} as const;