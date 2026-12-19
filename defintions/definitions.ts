export type Song = {
  id: string;
  title: string;
  artist: string;
  album: string;
  year: number;
  genre: string[];
  track_number: number;
  length: string;
  src: string;
  bandcamp_url: string;
  lyrics: string[];
};

export type Release = {
  id: string;
  title: string;
  artist: string;
  year: number;
  release_date: Date;
  genre: string[];
  cover_image: string;
  type: string;
  description: string;
  links: StreamingLink[];
  tracks: Song[];
};

export type StreamingLink = {
  name: string;
  label: string;
  url: string;
  icon: string;
};

export type Venue = {
  id: string;
  name: string;
  streetAddress: string;
  city: string;
  state: string;
  zip: string;
  link?: string;
  isPrivate?: boolean;
  createdAt: Date;
  updatedAt: Date;
};

export type CalendarEvent = {
  id: string;
  // title: string;
  date: Date;
  dayOfWeek: string;
  time: string;
  cost?: string;
  venueId: string;
  venueName: string;
  isPrivate: boolean;
  venueStreetAddress: string;
  venueCity: string;
  venueState: string;
  venueZip: string;
  description?: string;
  image?: string;
  imagePublicId?: string;
  ticketLink?: string;
  eventLink?: string;
  venueLink?: string;
  moreInfoLink?: string;
  createdAt: Date;
};