// import data
import { getCalendarEvents } from "../../../../actions/actions";
// import from next
import Image from "next/image";
// import definitions
import { CalendarEvent } from "@/defintions/definitions";
// import components
import CalendarEventDisplay from "../../../../ui/calendar-event-display";
import Heading from "../../../../ui/heading";
import FadeInOnScroll from "../../../../ui/fade-in-on-scroll";
import GoogleMapsLink from "@/ui/google-maps-link";
// import from utils
import { formatTime, formatDate } from "../../../../utils/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const events = await getCalendarEvents();
  const event = events.find((event: any) => event.id === String(id));

  if (!event) {
    return {};
  }

  const calendarEventOgImgUrl =
    "https://www.pomiamusic.com/images/open-graph/calendar-event-og.png";

  return {
    title: `${event.date} | Po Mia | St. Louis, Missouri`,
    description: event.description,
    alternates: {
      canonical: `/calendar/events/${id}`,
    },
    openGraph: {
      type: "website",
      locale: "en_US",
      url: `https://www.pomiamusic.com/calendar/events/${id}`,
      siteName: "Po Mia: St. Louis Musician",
      title: `${event.date} | Po Mia | St. Louis, Missouri`,
      description: event.description,
      images: [
        {
          url: calendarEventOgImgUrl,
          width: 1200,
          height: 630,
          alt: `${event.date} | Po Mia | St. Louis, Missouri`,
        },
      ],
    },
  };
}

export default async function CalendarEventPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const events = await getCalendarEvents();
  // console.log("events:", events);
  // console.log("Looking for id:", id, "as number:", Number(id));
  // console.log("Event ids:", events.map((e: any) => ({ id: e.id, type: typeof e.id })));

  const event = events.find((event: CalendarEvent) => {
    // console.log("Comparing:", event.id, "===", Number(id), "result:", event.id === Number(id));

    return event.id === String(id);
  });
  // const eventLink = event?.event_link;

  console.log("event:", event);
  if (!event) {
    return <div>Event not found</div>;
  }

  const formattedTime = formatTime(event.time);

  return (
    <div className="flex flex-col justify-center items-center w-full">
      <FadeInOnScroll>
        <div className="w-full max-w-2xl px-8 mt-8 mx-auto flex justify-center items-center">
          <CalendarEventDisplay
            id={event?.id}
            venueId={event.venueId}
            isPrivateVenue={event.isPrivate}
            image={event?.image}
            imagePublicId={event?.imagePublicId}
            date={
              typeof event?.date === "string"
                ? event?.date
                : event?.date?.toISOString().slice(0, 10)
            }
            dayOfWeek={event?.dayOfWeek}
            time={event.time}
            cost={event.cost ?? ""}
            venueName={event?.venueName}
            venueStreetAddress={event?.venueStreetAddress}
            venueCity={event?.venueCity}
            venueState={event?.venueState}
            venueZip={event?.venueZip}
            description={event?.description}
            ticketLink={event?.ticketLink}
            moreInfoLink={event?.moreInfoLink}
            venueLink={event?.venueLink}
            eventLink={event?.eventLink}
          />
        </div>
      </FadeInOnScroll>
    </div>
  );
}
