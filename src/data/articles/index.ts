import type { Article } from "./types";
import { article as limoCostPerHour } from "./how-much-does-a-limo-cost-per-hour";
import { article as napaWineTourLimo } from "./napa-valley-wine-tour-limo";
import { article as sfoAirportPickup } from "./sfo-airport-pickup-service";
import { article as weddingLimoCost } from "./wedding-limo-rental-san-francisco-cost";
import { article as corporateCarService } from "./corporate-car-service-san-francisco";
import { article as sfoToNapa } from "./sfo-to-napa-valley";
import { article as limoVsRideshare } from "./limo-service-vs-rideshare-cost";
import { article as earlyMorningFlight } from "./early-morning-flight-airport-ride-san-francisco";
import { article as napaVsSonoma } from "./napa-vs-sonoma-wine-tour";
import { article as oakAirportPickup } from "./oak-airport-pickup-service";
import { article as sjcAirportCarService } from "./sjc-airport-car-service";
import { article as napaOneDayItinerary } from "./napa-valley-one-day-itinerary";
import { article as sonomaWineTour } from "./sonoma-wine-tour-from-san-francisco";
import { article as designatedDriverNapa } from "./designated-driver-napa-winery-tour";
import { article as promLimoRental } from "./prom-limo-rental-bay-area";
import { article as birthdayLimo } from "./birthday-limo-rental-san-francisco";
import { article as quinceaneraLimo } from "./quinceanera-limo-san-francisco";
import { article as oracleParkEvent } from "./oracle-park-event-transportation";
import { article as levisStadiumCharter } from "./levis-stadium-charter-sprinter-rental";
import { article as chaseCenterEvent } from "./chase-center-event-limo-service";
import { article as sprinterWithDriver } from "./sprinter-van-rental-with-driver-vs-without";
import { article as sedanVsSuv } from "./sedan-vs-suv-airport-transfer";
import { article as funeralLimo } from "./funeral-limousine-service-bay-area";
import { article as roadshowSF } from "./financial-roadshow-transportation-san-francisco";
import { article as hourlyCharter } from "./hourly-charter-limo-how-it-works";
import { article as sfToSacramento } from "./san-francisco-to-sacramento-car-service";
import { article as bestSfoCarService } from "./best-sfo-car-service";
import { article as sfToMonterey } from "./san-francisco-to-monterey-day-trip";
import { article as napaToSfo } from "./napa-to-sfo-airport-transfer";
import { article as chauffeurChecklist } from "./what-to-look-for-in-a-chauffeur-service";
import { article as cruiseTerminal } from "./san-francisco-cruise-terminal-transportation";
import { article as sfoToLakeTahoe } from "./sfo-to-lake-tahoe-car-service";
import { article as sfToYosemite } from "./san-francisco-to-yosemite-day-trip";
import { article as sfoToSantaCruz } from "./sfo-to-santa-cruz-car-service";
import { article as napaBachelorette } from "./napa-bachelorette-party-transportation";
import { article as weddingGuestShuttle } from "./wedding-guest-shuttle-san-francisco";
import { article as sfoToBigSur } from "./sfo-to-big-sur-car-service";
import { article as muirWoods } from "./muir-woods-day-trip-from-san-francisco";
import { article as sfoToSiliconValley } from "./sfo-to-silicon-valley-car-service";
import { article as tipLimoDriver } from "./how-much-to-tip-a-limo-driver";
import { article as sonomaSts } from "./sonoma-county-airport-sts-car-service";
import { article as healdsburgChauffeur } from "./healdsburg-wine-tour-chauffeur";
import { article as pebbleBeachGolf } from "./pebble-beach-golf-transportation";
import { article as stanfordParentsWeekend } from "./stanford-university-car-service-parents-weekend";
import { article as sfoPrivateJetFbo } from "./sfo-private-jet-fbo-car-service";
import { article as napaCorporateRetreat } from "./napa-corporate-retreat-transportation";
import { article as greekTheatreBerkeley } from "./greek-theatre-berkeley-concert-transportation";
import { article as familyAirportTransferSfo } from "./family-airport-transfer-sfo";
import { article as graduationLimo } from "./graduation-limo-rental-bay-area";

export type { Article, ArticleBlock, ArticleFaq } from "./types";

/**
 * Published blog articles, in display order (money-first cadence from the
 * 30-topic SEO map: cost/booking intent first, then flagship services).
 * Remaining topics from the map get appended here as they publish.
 */
export const articles: Article[] = [
  limoCostPerHour,
  napaWineTourLimo,
  sfoAirportPickup,
  weddingLimoCost,
  corporateCarService,
  sfoToNapa,
  limoVsRideshare,
  earlyMorningFlight,
  napaVsSonoma,
  oakAirportPickup,
  sjcAirportCarService,
  napaOneDayItinerary,
  sonomaWineTour,
  designatedDriverNapa,
  promLimoRental,
  birthdayLimo,
  quinceaneraLimo,
  oracleParkEvent,
  levisStadiumCharter,
  chaseCenterEvent,
  sprinterWithDriver,
  sedanVsSuv,
  funeralLimo,
  roadshowSF,
  hourlyCharter,
  sfToSacramento,
  bestSfoCarService,
  sfToMonterey,
  napaToSfo,
  chauffeurChecklist,
  cruiseTerminal,
  sfoToLakeTahoe,
  sfToYosemite,
  sfoToSantaCruz,
  napaBachelorette,
  weddingGuestShuttle,
  sfoToBigSur,
  muirWoods,
  sfoToSiliconValley,
  tipLimoDriver,
  sonomaSts,
  healdsburgChauffeur,
  pebbleBeachGolf,
  stanfordParentsWeekend,
  sfoPrivateJetFbo,
  napaCorporateRetreat,
  greekTheatreBerkeley,
  familyAirportTransferSfo,
  graduationLimo,
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}
