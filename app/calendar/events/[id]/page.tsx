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
      {/* <Heading
        text={`po mia @ ${event.venueName.toLowerCase()}`}
        headingLevel={2}
        className="text-4xl font-bold text-shadow-black-background-black"
      /> */}
      {/* <div className="px-8 w-full mx-auto flex flex-col justify-center items-center">
        <div className="flex flex-col justify-center items-center p-8 gap-4 bg-black/50 rounded-4xl shadow-lg shadow-white border-2 border-border-default w-full max-w-xl my-8">
          {event.image && (
            <img
              src={event.image}
              alt={`${event.date} | Po Mia | St. Louis, Missouri`}
              className="w-full max-w-xl rounded-4xl mb-4"
            />
          )}
          {!event.image && (
            <Image
              src={`/logos/cube-butterfly.png`}
              alt="Show poster"
              width={300}
              height={425}
              className="shadow-md shadow-white rounded-3xl border-2 border-border-default p-4"
            />
          )}
          <div className="text-lg w-full max-w-4xl flex flex-col justify-center items-center ">
            <p className="text-shadow-black-background-black text-xl font-medium">
              {event.dayOfWeek}
            </p>
            <p className="text-shadow-black-background-black text-xl font-medium">
              {typeof event.date === "string"
                ? formatDate(event.date)
                : formatDate(event.date?.toISOString().slice(0, 10))}
            </p>
            <p className="text-shadow-black-background-black text-xl font-medium">
              {formattedTime}
            </p>
          </div>

          <div className="w-full flex flex-col justify-center items-center">
            {event.venueLink ? (
              <a
                href={event.venueLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-shadow-black-background-black text-3xl font-semibold mb-1 underline decoration-[#ff7f00] hover:decoration-blue-800">
                {event.venueName}
              </a>
            ) : (
              <p className="text-shadow-black-background-black text-3xl font-semibold mb-1">
                {event.venueName}
              </p>
            )}
            <GoogleMapsLink
              addressLineOne={event.venueStreetAddress}
              city={event.venueCity}
              state={event.venueState}
              zipCode={Number(event.venueZip)}
              className="text-shadow-black-background-black underline decoration-blue-600 hover:decoration-blue-800 text-lg"
            />
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="text-shadow-black-background-black text-xl font-semibold">
              {event.cost ? `Cost: ${event.cost}` : "Free Event"}
            </p>
          </div>
          <div className="w-full flex flex-col justify-center items-center">
            <p className="text-shadow-black-background-black text-lg">
              {event.description}
            </p>
          </div>
        </div>
      </div> */}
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
