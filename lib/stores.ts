export type Store = {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  chain: string;
  lat: number;
  lng: number;
};

const stores: Store[] = [
  // Holiday Oil locations
  { name: "Holiday Oil #01", address: "4391 W 3500 S",              city: "West Valley City", state: "UT", zip: "84120", chain: "Holiday Oil", lat: 40.6975, lng: -111.9440 },
  { name: "Holiday Oil #02", address: "5041 W Rosecrest Rd",        city: "Herriman",         state: "UT", zip: "84096", chain: "Holiday Oil", lat: 40.5140, lng: -112.0510 },
  { name: "Holiday Oil #04", address: "3086 S 2700 W",              city: "West Valley City", state: "UT", zip: "84119", chain: "Holiday Oil", lat: 40.7065, lng: -111.9177 },
  { name: "Holiday Oil #05", address: "1033 W South Jordan Pkwy",   city: "South Jordan",     state: "UT", zip: "84095", chain: "Holiday Oil", lat: 40.5569, lng: -111.9298 },
  { name: "Holiday Oil #13", address: "3436 S 2300 E",              city: "Salt Lake City",   state: "UT", zip: "84109", chain: "Holiday Oil", lat: 40.7095, lng: -111.8330 },
  { name: "Holiday Oil #19", address: "2778 S State St",            city: "South Salt Lake",  state: "UT", zip: "84115", chain: "Holiday Oil", lat: 40.7160, lng: -111.8907 },
  { name: "Holiday Oil #25", address: "6189 S 3200 W",              city: "Taylorsville",     state: "UT", zip: "84129", chain: "Holiday Oil", lat: 40.6467, lng: -111.9580 },
  { name: "Holiday Oil #31", address: "6995 S 1300 W",              city: "West Jordan",      state: "UT", zip: "84084", chain: "Holiday Oil", lat: 40.6243, lng: -111.9144 },
  { name: "Holiday Oil #34", address: "6382 W 13400 S",             city: "Herriman",         state: "UT", zip: "84096", chain: "Holiday Oil", lat: 40.5048, lng: -112.0620 },
  { name: "Holiday Oil #52", address: "5487 W 11800 S",             city: "Herriman",         state: "UT", zip: "84065", chain: "Holiday Oil", lat: 40.5316, lng: -112.0511 },
  { name: "Holiday Oil #53", address: "11415 S Redwood Rd",         city: "South Jordan",     state: "UT", zip: "84095", chain: "Holiday Oil", lat: 40.5378, lng: -111.9378 },
  { name: "Holiday Oil #71", address: "15235 Porter Rockwell Blvd", city: "Bluffdale",        state: "UT", zip: "84065", chain: "Holiday Oil", lat: 40.4812, lng: -111.9250 },
  { name: "Holiday Oil #75", address: "3047 W 300 N",               city: "Clearfield",       state: "UT", zip: "84015", chain: "Holiday Oil", lat: 41.1096, lng: -111.9878 },
  { name: "Holiday Oil #76", address: "975 E 1700 S",               city: "Clearfield",       state: "UT", zip: "84015", chain: "Holiday Oil", lat: 41.0932, lng: -111.9672 },
  { name: "Holiday Oil",     address: "4820 Highland Dr",           city: "Salt Lake City",   state: "UT", zip: "84117", chain: "Holiday Oil", lat: 40.6651, lng: -111.8395 },
  { name: "Holiday Oil",     address: "1223 W 1600 N",              city: "Orem",             state: "UT", zip: "84057", chain: "Holiday Oil", lat: 40.3152, lng: -111.7380 },
  { name: "Holiday Oil",     address: "290 W Center St",            city: "Orem",             state: "UT", zip: "84057", chain: "Holiday Oil", lat: 40.2969, lng: -111.6978 },
  { name: "Holiday Oil",     address: "7505 S State St",            city: "Midvale",          state: "UT", zip: "84047", chain: "Holiday Oil", lat: 40.6270, lng: -111.8893 },
  { name: "Holiday Oil",     address: "3189 W 7800 S",              city: "West Jordan",      state: "UT", zip: "84084", chain: "Holiday Oil", lat: 40.6077, lng: -111.9582 },
  { name: "Holiday Oil",     address: "3978 Innovation Dr",         city: "Riverton",         state: "UT", zip: "84065", chain: "Holiday Oil", lat: 40.5220, lng: -111.9738 },
  { name: "Holiday Oil",     address: "747 S Spanish Fork Pkwy",    city: "Spanish Fork",     state: "UT", zip: "84660", chain: "Holiday Oil", lat: 40.1003, lng: -111.6115 },
];

// Haversine formula — returns distance in miles
export function distanceMiles(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 3958.8;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
    Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function getNearestStores(userLat: number, userLng: number, count = 3): (Store & { miles: number })[] {
  return stores
    .map((s) => ({ ...s, miles: distanceMiles(userLat, userLng, s.lat, s.lng) }))
    .sort((a, b) => a.miles - b.miles)
    .slice(0, count);
}
