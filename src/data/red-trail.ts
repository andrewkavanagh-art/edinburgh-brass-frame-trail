export type Stop = {
  n: number;
  title: string;
  area: string;
  lookFor: string;
  stand: string;
  light: string;
  film: string;
  settings: string;
  /** Approximate plaque position */
  lat: number;
  lng: number;
};

export const redTrail: Stop[] = [
  { n: 1, lat: 55.953, lng: -3.189, title: "The North Bridge", area: "Outside the Edinburgh & Scotland Information Centre, Princes St",
    lookFor: "The long iron spans of North Bridge leaping over Waverley, with the Old Town skyline stacked behind.",
    stand: "Find the brass plaque on the pavement by the old Information Centre doors at the top of Waverley Steps. Face the way the plaque reads.",
    light: "Late afternoon, when low western sun rakes across the bridge's ironwork.",
    film: "Fujicolor C200 / Fuji 200", settings: "f/8, 1/250s. Focus at infinity, include a bus for scale." },
  { n: 2, lat: 55.9547, lng: -3.183, title: "The view from Calton Hill", area: "Calton Hill",
    lookFor: "The Dugald Stewart Monument framing the Old Town, Castle and Princes Street running west.",
    stand: "The plaque sits near the Dugald Stewart Monument path. Stand on it and face as it reads — west along the city.",
    light: "Golden hour, or sunrise for empty paths and soft mist over the rooftops.",
    film: "Fuji Velvia 50 (slide) or Kodak Portra 160", settings: "f/11, 1/60s on a tripod or steady wall. Meter for the sky." },
  { n: 3, lat: 55.953, lng: -3.2, title: "George St & Frederick St, looking north", area: "New Town",
    lookFor: "Frederick Street dropping away downhill towards the Firth of Forth and Fife on a clear day.",
    stand: "Plaque on the corner pavement at the George St / Frederick St junction. Face north, the way it reads.",
    light: "Midday on a clear day for the furthest view; overcast flattens the Fife hills.",
    film: "Fuji Superia 400 / Kodak Gold 200", settings: "f/8, 1/500s. Use a longer lens to stack the hills." },
  { n: 4, lat: 55.9515, lng: -3.196, title: "East End of Princes St from the Mound steps", area: "The Mound",
    lookFor: "The Scott Monument, Balmoral clock tower and the sweep of the New Town eastward.",
    stand: "Plaque near the top of the steps on the Mound beside the galleries. Face east, as it reads.",
    light: "Morning, with the sun behind the Balmoral for silhouettes, or blue hour when the lights come on.",
    film: "Fujicolor Pro 400H (or Portra 400)", settings: "Day: f/8, 1/250s. Blue hour: f/2.8, 1/30s braced." },
  { n: 5, lat: 55.9496, lng: -3.2052, title: "Edinburgh Castle from St Cuthbert's Churchyard", area: "West Princes St Gardens",
    lookFor: "The Castle rock rising sheer above old gravestones and the watchtower.",
    stand: "Plaque on the churchyard path below the Castle. Face up towards the rock, the way it reads.",
    light: "Late afternoon to sunset, when the Castle glows warm.",
    film: "Kodak Portra 160 / Fuji Pro 160NS", settings: "f/11, 1/125s. Keep a headstone in the foreground." },
  { n: 6, lat: 55.952, lng: -3.2075, title: "Charlotte Square", area: "West end of George St",
    lookFor: "Robert Adam's palace-fronted north side, the green garden and the dome of West Register House.",
    stand: "Plaque on the pavement at the square's edge. Face the way it reads, towards Adam's facade.",
    light: "Morning, when the sun lights the north side's stone.",
    film: "Ilford FP4 125 (B&W)", settings: "f/8, 1/125s. Yellow filter for crisper stone." },
  { n: 7, lat: 55.9555, lng: -3.207, title: "Moray Place", area: "Moray Estate",
    lookFor: "A grand twelve-sided circus of Georgian townhouses curving around a private garden.",
    stand: "Plaque on the pavement of the circus. Face as it reads and let the curve lead the eye.",
    light: "Overcast or soft morning light — the tall facades throw deep shade.",
    film: "Ilford HP5 400 (B&W)", settings: "f/5.6, 1/125s. Wide lens; keep verticals straight." },
  { n: 8, lat: 55.9545, lng: -3.2105, title: "Dean Village & the Water of Leith", area: "Dean Bridge",
    lookFor: "The old mill village far below Telford's Dean Bridge, red roofs and the river.",
    stand: "Plaque near Dean Bridge / Bell's Brae. Face down into the village as it reads.",
    light: "Mid-morning, when sun first reaches into the valley.",
    film: "Fuji Superia 400 / Kodak Ektar 100", settings: "f/8, 1/125s. Meter for the shaded buildings." },
  { n: 9, lat: 55.953, lng: -3.216, title: "Dean Village from the waterside", area: "Water of Leith Walkway",
    lookFor: "Well Court's tower and the old houses reflected in the river.",
    stand: "Plaque by the riverside path. Face across the water to the buildings, the way it reads.",
    light: "Still mornings for mirror reflections; autumn for colour.",
    film: "Kodak Portra 400 / Fuji C200", settings: "f/5.6, 1/60s. Slow shutter if the river is calm." },
  { n: 10, lat: 55.9478, lng: -3.215, title: "St Mary's Cathedral from Grosvenor Crescent", area: "West End",
    lookFor: "The three spires of St Mary's Episcopal Cathedral closing the vista of the crescent.",
    stand: "Plaque on the Grosvenor Crescent pavement. Face towards the spires, as it reads.",
    light: "Late afternoon or dusk, when the spires go dark against the sky.",
    film: "Fujicolor Pro 400H / Ilford HP5", settings: "f/8, 1/250s; at dusk f/2.8, 1/30s." },
];
