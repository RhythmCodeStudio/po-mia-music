import type { Venue } from "@/defintions/definitions";

export const venues: Venue[] = [
  {
    id: "1",
    name: "Venice Cafe",
    streetAddress: "1903 Pestalozzi St",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.thevenicecafe.com/",
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: "2",
    name: "OffBroadway",
    streetAddress: "3509 Lemp Ave",
    city: "St. Louis",
    state: "MO",
    zip: "63118",
    link: "https://www.offbroadwaystl.com/",
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: "3",
    name: "",
    streetAddress: "",
    city: "St. Louis",
    state: "MO",
    zip: "",
    link: "",
    createdAt: new Date(),
    updatedAt: new Date()
  }
];