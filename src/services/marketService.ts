import { UserInputFormState, DistrictData, TalukaData } from '../types/index.js';
import { GUJARAT_DISTRICTS, getDistrictById, getTalukaById } from '../data/gujarat/districts.js';
import { TALUKA_CENSUS } from '../data/gujarat/census.js';
import { localizeActivities } from '../data/gujarat/activityNames.js';
import { BUSINESS_LOCAL_TEXT } from '../data/businesses/localText.js';

export interface LocalMarket {
  district: DistrictData;
  taluka: TalukaData;
  villageName: string;
  /** Census 2011 population, or null when the user typed a place that is not in the list. */
  villagePopulation: number | null;
  peoplePerKm2: number;
  householdSize: number;
  peopleWithin5Km: number;
  peopleWithin10Km: number;
  /** Local clusters and activities that support this kind of business. */
  supportingClusters: string[];
  /** How many different activities those are: three dairy entries count as one. */
  distinctSupport: number;
}

const roundTo = (n: number, step: number) => Math.round(n / step) * step;

/**
 * Market facts for a location. People within 5 and 10 km are estimated as
 * (rural people per sq km in the taluka) x (area of the circle), Census 2011.
 */
export function getLocalMarket(input: UserInputFormState): LocalMarket {
  const district = getDistrictById(input.district) || GUJARAT_DISTRICTS[0];
  const taluka = getTalukaById(district.id, input.taluka) || district.talukas[0];
  const census = TALUKA_CENSUS[taluka.id];
  const wanted = input.village.trim().toLowerCase();
  const village = census.villages.find(([name]) => name.toLowerCase() === wanted);
  const villagePopulation = village ? village[1] : null;

  const peoplePerKm2 = census.ruralPopulation / census.ruralAreaKm2;
  const within = (km: number) =>
    roundTo(Math.max(villagePopulation || 0, peoplePerKm2 * Math.PI * km * km), 1000);

  const pattern = BUSINESS_LOCAL_TEXT[input.businessCategory].clusterPattern;
  const local = [
    ...taluka.prominentClusters,
    ...taluka.majorEconomicActivities,
    ...district.marketCharacteristics.majorProduce,
  ];

  const supportingClusters = [...new Set(local.filter((item) => pattern.test(item)))];

  return {
    district,
    taluka,
    villageName: input.village.trim(),
    villagePopulation,
    peoplePerKm2: Math.round(peoplePerKm2),
    householdSize: census.ruralPopulation / census.ruralHouseholds,
    peopleWithin5Km: within(5),
    peopleWithin10Km: within(10),
    supportingClusters,
    // The Gujarati names group entries by activity
    distinctSupport: localizeActivities(supportingClusters, 'gu').length,
  };
}
