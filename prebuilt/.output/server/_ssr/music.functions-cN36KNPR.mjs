import { c as createSsrRpc } from "./AuthProvider-FlSJdSRc.mjs";
import { a as createServerFn } from "./server-CNzg8g9m.mjs";
import { o as objectType, s as stringType, n as numberType, a as arrayType, e as enumType } from "../_libs/zod.mjs";
const query = objectType({
  q: stringType().trim().min(2).max(80)
});
const idInput = objectType({
  id: numberType().int().positive()
});
const searchCatalog = createServerFn({
  method: "POST"
}).inputValidator((input) => query.parse(input)).handler(createSsrRpc("24f60bf417645abc5450a9e6c628ec395b95e3547d9f6c3561ff9c04b01354f5"));
const getCatalogAlbum = createServerFn({
  method: "POST"
}).inputValidator((input) => idInput.parse(input)).handler(createSsrRpc("9e771f6c2a8ca61c4b1f5c1bf2d5e906c95dad75df27d4a752cdea8f4ff6e00c"));
const getCatalogArtist = createServerFn({
  method: "POST"
}).inputValidator((input) => idInput.parse(input)).handler(createSsrRpc("47a266506eeb7d9eb3dbf0ff100355de2b5b7a43d1d73a467c5b64336bcf4271"));
const getGenreCatalog = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  names: arrayType(stringType().trim().min(1).max(60)).max(24),
  deezerGenre: numberType().int().positive().optional()
}).parse(input)).handler(createSsrRpc("0ee79900d6fb0214a01f7581de725bbfbbd9dfeadf1fa08fe95381ff077e85ee"));
const coverItem = objectType({
  key: stringType().max(60),
  type: enumType(["album", "track", "artist"]),
  q: stringType().trim().min(2).max(100),
  artist: stringType().trim().max(60)
});
const getReviewCovers = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  items: arrayType(coverItem).max(60)
}).parse(input)).handler(createSsrRpc("fff3b37883f6d708b486d81fdb8ff28da15cfb0274e146fb26918e68bfe7a536"));
const getExternalShows = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  q: stringType().trim().max(80).optional(),
  artists: arrayType(stringType().trim().min(2).max(60)).max(10).optional(),
  near: objectType({
    lat: numberType().min(-90).max(90),
    lng: numberType().min(-180).max(180)
  }).optional(),
  /** Ciudad del fan: suma recitales de cualquier artista en esa ciudad. */
  city: stringType().trim().min(2).max(60).optional()
}).parse(input ?? {})).handler(createSsrRpc("522aa85cbb8fce92d84be3391ada9011fc90f0023a0fd4439e87bce8855aa852"));
const getShowsDiag = createServerFn({
  method: "POST"
}).handler(createSsrRpc("f044009b28cd8da7eb12a3ef706b1f43c22904bcbce4756148fc47c3c2b2dafc"));
const cleanArtist = (a) => a.replace(/\b(tickets?|entradas|concerts?|concierto|live|en vivo|tour|gira|show|world tour)\b/gi, " ").replace(/[|·,–-]+\s*$/, "").replace(/\s+/g, " ").trim() || a;
const ticketSearchUrl = (artist) => `https://www.google.com/search?q=${encodeURIComponent(`${cleanArtist(artist)} entradas`)}`;
const findTicketLink = createServerFn({
  method: "POST"
}).inputValidator((input) => objectType({
  artist: stringType().trim().min(2).max(80),
  venue: stringType().trim().max(80).optional()
}).parse(input)).handler(createSsrRpc("df3f5637281102d062ea0f245e5f029f36a18a668189b43bb3a63c368806ad8a"));
export {
  getCatalogAlbum as a,
  getShowsDiag as b,
  getReviewCovers as c,
  getGenreCatalog as d,
  getExternalShows as e,
  findTicketLink as f,
  getCatalogArtist as g,
  searchCatalog as s,
  ticketSearchUrl as t
};
