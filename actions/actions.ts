"use server";
import { neon } from "@neondatabase/serverless";
import { auth } from "@/auth/server";
import { redirect } from "next/navigation";
import { CalendarEvent, Venue } from "@/defintions/definitions";
import { v4 as uuidv4 } from "uuid";

const sql = neon(`${process.env.DATABASE_URL}`);

// auth actions
export async function getSession() {
  const session = await auth.getSession();
  return session;
}

export async function signOut() {
  await auth.signOut();
  redirect("/");
}

// mailing list actions
export async function signUpForMailingList(email: string) {
  await sql`
    INSERT INTO mailing_list (email)
    VALUES (${email})
    ON CONFLICT (email) DO NOTHING
  `;
}

export async function getMailingList() {
  const entries = await sql`
    SELECT * FROM mailing_list
  `;
  return entries;
}

export async function removeFromMailingList(email: string) {
  await sql`
    DELETE FROM mailing_list
    WHERE email = ${email}
  `;
}

// calendar event actions
export async function createCalendarEvent(event: {
  date: string;
  dayOfWeek: string;
  time: string;
  cost?: string;
  venueId: string;
  description?: string;
  image?: string;
  imagePublicId?: string;
  ticketLink?: string;
  eventLink?: string;
  venueLink?: string;
  moreInfoLink?: string;
}) {
  const id = uuidv4();
  const createdAt = new Date();

  await sql`
    INSERT INTO calendar_events (
      id,
      date,
      day_of_week,
      time,
      cost,
      venue_id,
      description,
      image,
      image_public_id,
      ticket_link,
      event_link,
      venue_link,
      more_info_link,
      created_at
    ) VALUES (
      ${id},
      ${event.date},
      ${event.dayOfWeek},
      ${event.time},
      ${event.cost ?? null},
      ${event.venueId},
      ${event.description ?? null},
      ${event.image ?? null},
      ${event.imagePublicId ?? null},
      ${event.ticketLink ?? null},
      ${event.eventLink ?? null},
      ${event.venueLink ?? null},
      ${event.moreInfoLink ?? null},
      ${createdAt}
    )
  `;
}

export async function getCalendarEventById(id: string) {
  const events = await sql`
    SELECT
      e.id,
      e.date,
      e.day_of_week AS "dayOfWeek",
      e.time,
      e.cost,
      e.venue_id AS "venueId",
      v.name AS "venueName",
      v.is_private AS "isPrivate",
      v.street_address AS "venueStreetAddress",
      v.city AS "venueCity",
      v.state AS "venueState",
      v.zip AS "venueZip",
      e.description,
      e.image,
      e.image_public_id AS "imagePublicId",
      e.ticket_link AS "ticketLink",
      e.event_link AS "eventLink",
      e.venue_link AS "venueLink",
      e.more_info_link AS "moreInfoLink",
      e.created_at AS "createdAt"
    FROM calendar_events e
    JOIN venues v ON v.id = e.venue_id
    WHERE e.id = ${id}
  `;

  return events[0] as CalendarEvent | undefined;
}

export async function getCalendarEvents() {
  const events = await sql`
    SELECT
      e.id,
      e.date,
      e.day_of_week AS "dayOfWeek",
      e.time,
      e.cost,
      e.venue_id AS "venueId",
      v.name AS "venueName",
      v.is_private AS "isPrivate",
      v.street_address AS "venueStreetAddress",
      v.city AS "venueCity",
      v.state AS "venueState",
      v.zip AS "venueZip",
      e.description,
      e.image,
      e.image_public_id AS "imagePublicId",
      e.ticket_link AS "ticketLink",
      e.event_link AS "eventLink",
      e.venue_link AS "venueLink",
      e.more_info_link AS "moreInfoLink",
      e.created_at AS "createdAt"
    FROM calendar_events e
    JOIN venues v ON v.id = e.venue_id
    ORDER BY e.date, e.time
  `;

  return events as CalendarEvent[];
}

export async function updateCalendarEvent(event: {
  id: string;
  date: string;
  dayOfWeek: string;
  time: string;
  cost?: string;
  venueId: string;
  description?: string;
  image?: string;
  imagePublicId?: string;
  ticketLink?: string;
  eventLink?: string;
  venueLink?: string;
  moreInfoLink?: string;
}) {
  await sql`
    UPDATE calendar_events
    SET
      date = ${event.date},
      day_of_week = ${event.dayOfWeek},
      time = ${event.time},
      cost = ${event.cost ?? null},
      venue_id = ${event.venueId},
      description = ${event.description ?? null},
      image = ${event.image ?? null},
      image_public_id = ${event.imagePublicId ?? null},
      ticket_link = ${event.ticketLink ?? null},
      event_link = ${event.eventLink ?? null},
      venue_link = ${event.venueLink ?? null},
      more_info_link = ${event.moreInfoLink ?? null}
    WHERE id = ${event.id}
  `;
}

// delete calendar event by id
export async function deleteCalendarEvent(id: string) {
  await sql`
    DELETE FROM calendar_events
    WHERE id = ${id}
  `;
}

// venue management

type VenueInput = Omit<Venue, "id" | "createdAt" | "updatedAt">;
type VenueRow = Omit<Venue, "link"> & { link: string | null };

export async function createVenue(venue: VenueInput) {
  const id = uuidv4();
  const createdAt = new Date();

  await sql`
    INSERT INTO venues (
      id, name, is_private,street_address, city, state, zip, link, created_at, updated_at
    ) VALUES (
      ${id},
      ${venue.name},
      ${venue.isPrivate},
      ${venue.streetAddress},
      ${venue.city},
      ${venue.state},
      ${venue.zip},
      ${venue.link ?? null},
      ${createdAt},
      ${createdAt}
    )
  `;
  return { ...venue, id, createdAt, updatedAt: createdAt };
}

export async function getVenueById(id: string) {
  const venues = await sql`
    SELECT
      id,
      name,
      is_private AS "isPrivate",
      street_address AS "streetAddress",
      city,
      state,
      zip,
      link AS "link",
      created_at AS "createdAt",
      updated_at AS "updatedAt"
    FROM venues
    WHERE id = ${id}
  `;

  const venue = venues[0] as VenueRow | undefined;
  return venue ? { ...venue, link: venue.link ?? undefined } : undefined;
}

export async function getVenues() {
  const venues = await sql`
    SELECT
      id,
      name,
      is_private AS "isPrivate",
      street_address AS "streetAddress",
      city,
      state,
      zip,
      link,
      created_at AS "createdAt",
      updated_at AS "updatedAt"
    FROM venues
  `;

  return (venues as VenueRow[]).map((venue) => ({
    ...venue,
    link: venue.link ?? undefined,
  }));
}

export async function updateVenue(venue: VenueInput & Pick<Venue, "id">) {
  await sql`
    UPDATE venues
    SET
      name = ${venue.name},
      is_private = ${venue.isPrivate},
      street_address = ${venue.streetAddress},
      city = ${venue.city},
      state = ${venue.state},
      zip = ${venue.zip},
      link = ${venue.link ?? null},
      updated_at = ${new Date()}
    WHERE id = ${venue.id}
  `;
}

export async function deleteVenue(id: string) {
  await sql`
    DELETE FROM venues
    WHERE id = ${id}
  `;
}