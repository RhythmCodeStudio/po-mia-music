import type { Venue } from "@/defintions/definitions";

const venueData: Omit<Venue, "id" | "createdAt" | "updatedAt">[] = [
  { name: "Venice Cafe", streetAddress: "1903 Pestalozzi St", city: "St. Louis", state: "MO", zip: "63118", link: "https://www.thevenicecafe.com/" },
  { name: "Off Broadway", streetAddress: "3509 Lemp Ave", city: "St. Louis", state: "MO", zip: "63118", link: "https://www.offbroadwaystl.com/" },
  { name: "The Pageant", streetAddress: "6161 Delmar Blvd", city: "St. Louis", state: "MO", zip: "63112", link: "https://www.thepageant.com/" },
  { name: "Delmar Hall", streetAddress: "6133 Delmar Blvd", city: "St. Louis", state: "MO", zip: "63112", link: "https://www.thepageant.com/" },
  { name: "Blueberry Hill Duck Room", streetAddress: "6504 Delmar Blvd", city: "University City", state: "MO", zip: "63130", link: "https://blueberryhill.com/" },
  { name: "Old Rock House", streetAddress: "1200 S 7th St", city: "St. Louis", state: "MO", zip: "63104", link: "https://oldrockhouse.com/" },
  { name: "Broadway Oyster Bar", streetAddress: "736 S Broadway", city: "St. Louis", state: "MO", zip: "63102", link: "https://www.broadwayoysterbar.com/" },
  { name: "BB's Jazz, Blues & Soups", streetAddress: "700 S Broadway", city: "St. Louis", state: "MO", zip: "63102", link: "https://bbsblues.com/" },
  { name: "1860 Saloon", streetAddress: "1860 S 9th St", city: "St. Louis", state: "MO", zip: "63104", link: "https://1860saloon.com/" },
  { name: "The Dark Room", streetAddress: "3610 Grandel Square", city: "St. Louis", state: "MO", zip: "63108", link: "https://kranzbergartsfoundation.org/the-dark-room/" },
  { name: "Central Stage", streetAddress: "3524 Washington Ave", city: "St. Louis", state: "MO", zip: "63103", link: "https://kranzbergartsfoundation.org/central-stage/" },
  { name: "The Focal Point", streetAddress: "2720 Sutton Blvd", city: "Maplewood", state: "MO", zip: "63143", link: "https://thefocalpoint.org/" },
  { name: "The Golden Record", streetAddress: "2720 Cherokee St", city: "St. Louis", state: "MO", zip: "63118", link: "https://thegoldenrecord.live/" },
  { name: "The Heavy Anchor", streetAddress: "5226 Gravois Ave", city: "St. Louis", state: "MO", zip: "63116", link: "https://www.theheavyanchor.com/" },
  { name: "The Sinkhole", streetAddress: "7423 S Broadway", city: "St. Louis", state: "MO", zip: "63111", link: "https://sinkholerecords.com/" },
  { name: "Red Flag", streetAddress: "3040 Locust St", city: "St. Louis", state: "MO", zip: "63103", link: "https://redflagstl.com/" },
  { name: "The Crack Fox", streetAddress: "1114 Olive St", city: "St. Louis", state: "MO", zip: "63101", link: "https://www.thecrackfox.com/" },
  { name: "Platypus", streetAddress: "4501 Manchester Ave", city: "St. Louis", state: "MO", zip: "63110", link: "https://www.drinkplatypus.com/" },
  { name: "The Attic Music Bar", streetAddress: "4247 S Kingshighway Blvd, 2nd Floor", city: "St. Louis", state: "MO", zip: "63109", link: "https://www.theatticmusicbar.com/" },
  { name: "Joe's Cafe", streetAddress: "6014 Kingsbury Ave", city: "St. Louis", state: "MO", zip: "63112", link: "https://www.facebook.com/joescafelive/" },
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