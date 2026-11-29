import photo0 from "@/assets/calton-hill.asset.json";
import photo1 from "@/assets/charlotte-square.asset.json";
import photo2 from "@/assets/dean-village.asset.json";
import photo3 from "@/assets/north-bridge-edinburgh.asset.json";
import photo4 from "@/assets/st-cuthberts-church-edinburgh.asset.json";
import photo5 from "@/assets/st-marys-cathedral-edinburgh-episcopal.asset.json";
import photo6 from "@/assets/the-mound.asset.json";

export type TrailPhoto = { url: string; caption: string; credit: string; source: string; license: string; licenseUrl: string };
export const photographs: TrailPhoto[] = [
  { url: photo0.url, caption: "Calton Hill", credit: "Saffron Blaze", source: "https://commons.wikimedia.org/wiki/File:Edinburgh_Calton_Hill.jpg", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0" },
  { url: photo1.url, caption: "Charlotte Square", credit: "Stephencdickson", source: "https://commons.wikimedia.org/wiki/File:Charlotte_Square_from_the_SW.JPG", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  { url: photo2.url, caption: "Dean Village", credit: "Gary Campbell-Hall", source: "https://commons.wikimedia.org/wiki/File:Dean_Village,_Edinburgh_(37952869852).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
  { url: photo3.url, caption: "North Bridge, Edinburgh", credit: "G Laird", source: "https://commons.wikimedia.org/wiki/File:North_Bridge_-_geograph.org.uk_-_922338.jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" },
  { url: photo4.url, caption: "St Cuthbert's Church, Edinburgh", credit: "StevenL", source: "https://commons.wikimedia.org/wiki/File:Edinburgh_-_2016_-_panoramio_-_StevenL_(5).jpg", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0" },
  { url: photo5.url, caption: "St Mary's Cathedral, Edinburgh (Episcopal)", credit: "Michael Artista", source: "https://commons.wikimedia.org/wiki/File:St_Mary\u2019s_Episcopal_Cathedral_Palmerston_Place_Edinburgh.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
  { url: photo6.url, caption: "The Mound", credit: "Paul Gillett", source: "https://commons.wikimedia.org/wiki/File:The_Mound,_Edinburgh_-_geograph.org.uk_-_3503955.jpg", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0" },
];
// Photograph studies are separate from plaque positions; replace this mapping with exact-view photographs later.
export const stopPhotographs = [photographs[3], photographs[0], photographs[1], photographs[6], photographs[4], photographs[1], photographs[1], photographs[2], photographs[2], photographs[5]];
export const heroPhotograph = photographs[2];
