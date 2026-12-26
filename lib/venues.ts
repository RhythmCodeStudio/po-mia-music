import type { Venue } from "@/defintions/definitions";
import { is } from "@react-three/fiber/dist/declarations/src/core/utils";

const venueData: Omit<Venue, "id" | "createdAt" | "updatedAt">[] = [
  // {
  //   name: "",
  //   streetAddress: "",
  //   city: "St. Louis",
  //   state: "MO",
  //   zip: "",
  //   link: "",
  //   isPrivate: false
  // },
  // {
  //   name: "",
  //   streetAddress: "",
  //   city: "",
  //   state: "",
  //   zip: "",
  //   link: "",
  //   isPrivate: false
  // },
  {
    name: "Venice Cafe",
    streetAddress: "1903 Pestalozzi St",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.thevenicecafe.com/",
    isPrivate: false
  },
  {
    name: "Off Broadway",
    streetAddress: "3509 Lemp Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.offbroadwaystl.com/",
    isPrivate: false
  },
  {
    name: "The Pageant",
    streetAddress: "6161 Delmar Blvd",
    city: "St. Louis",
    state: "MO",
    zip: "63112",
    link: "https://www.thepageant.com/",
    isPrivate: false
  },
  {
    name: "Delmar Hall",
    streetAddress: "6133 Delmar Blvd",
    city: "St. Louis",
    state: "MO",
    zip: "63112",
    link: "https://www.thepageant.com/",
    isPrivate: false
  },
  {
    name: "Blueberry Hill Duck Room",
    streetAddress: "6504 Delmar Blvd",
    city: "University City",
    state: "MO",
    zip: "63130",
    link: "https://blueberryhill.com/",
    isPrivate: false
  },
  {
    name: "Old Rock House",
    streetAddress: "1200 S 7th St",
    city: "St. Louis",
    state: "MO",
    zip: "63104",
    link: "https://oldrockhouse.com/",
    isPrivate: false
  },
  {
    name: "Broadway Oyster Bar",
    streetAddress: "736 S Broadway",
    city: "St. Louis",
    state: "MO",
    zip: "63102",
    link: "https://www.broadwayoysterbar.com/",
    isPrivate: false
  },
  {
    name: "1860 Saloon",
    streetAddress: "1860 S 9th St",
    city: "St. Louis",
    state: "MO",
    zip: "63104",
    link: "https://1860saloon.com/",
    isPrivate: false
  },
  {
    name: "The Dark Room",
    streetAddress: "3610 Grandel Square",
    city: "St. Louis",
    state: "MO",
    zip: "63108",
    link: "https://kranzbergartsfoundation.org/the-dark-room/",
    isPrivate: false
  },
  {
    name: "Central Stage",
    streetAddress: "3524 Washington Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63103",
    link: "https://kranzbergartsfoundation.org/central-stage/",
    isPrivate: false
  },
  {
    name: "The Focal Point",
    streetAddress: "2720 Sutton Blvd",
    city: "Maplewood",
    state: "MO",
    zip: "63143",
    link: "https://thefocalpoint.org/",
    isPrivate: false
  },
  {
    name: "The Golden Record",
    streetAddress: "2720 Cherokee St",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://thegoldenrecord.live/",
    isPrivate: false
  },
  {
    name: "The Heavy Anchor",
    streetAddress: "5226 Gravois Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63116",
    link: "https://www.theheavyanchor.com/",
    isPrivate: false
  },
  {
    name: "The Sinkhole",
    streetAddress: "7423 S Broadway",
    city: "St. Louis",
    state: "MO",
    zip: "63111",
    link: "https://sinkholerecords.com/",
    isPrivate: false
  },
  {
    name: "Red Flag",
    streetAddress: "3040 Locust St",
    city: "St. Louis",
    state: "MO",
    zip: "63103",
    link: "https://redflagstl.com/",
    isPrivate: false
  },
  {
    name: "The Crack Fox",
    streetAddress: "1114 Olive St",
    city: "St. Louis",
    state: "MO",
    zip: "63101",
    link: "https://www.thecrackfox.com/",
    isPrivate: false
  },
  {
    name: "Platypus",
    streetAddress: "4501 Manchester Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63110",
    link: "https://www.drinkplatypus.com/",
    isPrivate: false
  },
  {
    name: "The Attic Music Bar",
    streetAddress: "4247 S Kingshighway Blvd, 2nd Floor",
    city: "St. Louis",
    state: "MO",
    zip: "63109",
    link: "https://www.theatticmusicbar.com/",
    isPrivate: false
  },
  {
    name: "Joe's Cafe",
    streetAddress: "6014 Kingsbury Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63112",
    link: "https://www.facebook.com/joescafelive/",
    isPrivate: false
  },
  {
    name: "pop's blue moon",
    streetAddress: "5249 Pattison Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63110",
    link: "https://popsbluemoon.com/",
    isPrivate: false
  },
  {
    name: "Platypus",
    streetAddress: "4501 Manchester Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63110",
    link: "https://www.drinkplatypus.com/",
    isPrivate: false
  },
  {
    name: "Chill Dawg Cove",
    streetAddress: "",
    city: "St. Louis",
    state: "MO",
    zip: "",
    link: "",
    isPrivate: true
  },
  {
    name: "LB",
    streetAddress: "",
    city: "St. Louis",
    state: "MO",
    zip: "",
    link: "",
    isPrivate: true
  },
  {
    name: "The Knitting Factory",
    streetAddress: "",
    city: "St. Louis",
    state: "MO",
    zip: "",
    link: "",
    isPrivate: true
  },
  {
    name: "Dissonant Works",
    streetAddress: "2218 S Jefferson Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63104",
    link: "https://www.dissonantworks.org/",
    isPrivate: false
  },
  {
    name: "Kerr Foundation",
    streetAddress: "21 O'Fallon St",
    city: "St. Louis",
    state: "MO",
    zip: "63102",
    link: "https://wakfoundation.org/",
    isPrivate: false
  },
  {
    name: "Good Strangers",
    streetAddress: "2614 Cherokee St",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.instagram.com/good.strangers.cherokee/?hl=en",
    isPrivate: false
  },
  {
    name: "Arlo's",
    streetAddress: "",
    city: "St. Louis",
    state: "MO",
    zip: "",
    link: "",
    isPrivate: true
  },
  {
    name: "Tick Tock Tavern",
    streetAddress: "3459 Magnolia Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.instagram.com/ticktockstl/",
    isPrivate: false
  },
  {
    name: "CBGB",
    streetAddress: "3163 Grand Blvd",
    city: "St. Louis",
    state: "Missouri",
    zip: "63118",
    link: "https://www.facebook.com/p/CBGB-100057530135507/",
    isPrivate: false
  },
];

export const venues: Venue[] = venueData.map((venue, index) => {
  const now = new Date();
  return {
    ...venue,
    id: String(index + 1),
    createdAt: now,
    updatedAt: now,
  };
});
