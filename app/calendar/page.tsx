// import from next
import Image from "next/image";
// import components
import Heading from "../../ui/heading";
import CalendarClientContainer from "../../ui/calendar-client-container";
import Toaster from "../../ui/toaster";
// import InstallAppButton from "../../ui/install-app-button";
import FadeInOnScroll from "../../ui/fade-in-on-scroll";
// import data
import { getCalendarEvents } from "../../actions/actions";
import InstallAppButton from "@/ui/install-app-button";

// const calendarPageOgImgUrl = "https://www.pomiamusic.com/images/open-graph/calendar-og.png";

export const metadata = {
  title: "Calendar | Po Mia | St. Louis, Missouri",
  description:
    "Stay updated with Po Mia's latest events and performances. Check out the calendar for upcoming shows, appearances, and more.",
  alternates: {
    canonical: "/calendar",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pomiamusic.com/calendar",
    siteName: "Po Mia: St. Louis Musician",
    title: "Calendar | Po Mia | St. Louis, Missouri",
    description:
      "Stay updated with Po Mia's latest events and performances. Check out the calendar for upcoming shows, appearances, and more.",
    // images: [
    //   {
    //     url: calendarPageOgImgUrl,
    //     width: 1200,
    //     height: 630,
    //     alt: "Calendar | Po Mia | St. Louis, Missouri",
    //   },
    // {
    //   url: ,
    //   width: 1920,
    //   height: 1080,
    //   alt: "Calendar | Po Mia | St. Louis, Missouri",
    // },
    // {
    //   url: ,
    //   width: 1080,
    //   height: 1080,
    // },
    // {
    //   url: ,
    //   width: 600,
    //   height: 314,
    // }
    // ],
  },
};

export default async function Calendar() {
  const events = await getCalendarEvents();
  // const venues = await getVenues();
  // console.log("events:", events);
  // upComingEvents should listed the events in the order of soonest to latest
  const eventsInOrder = events.sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateA.getTime() - dateB.getTime();
  });

  const currentDate = new Date();
  // filter out past events
  const upComingEvents = eventsInOrder.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate >= currentDate;
  });

  const pastEvents = eventsInOrder.filter((event) => {
    const eventDate = new Date(event.date);
    return eventDate < currentDate;
  });

  return (
    <div className="flex flex-col grow items-center justify-center w-full">
      <Heading
        text="calendar"
        headingLevel={2}
        className="font-bold text-5xl text-shadow-black-background-black font-indie-flower tracking-widest"
      />
      <FadeInOnScroll>
        <div className="px-8">
          <CalendarClientContainer
            upComingEvents={upComingEvents}
            pastEvents={pastEvents}
            venues={[]}
          />
        </div>
      </FadeInOnScroll>
      <FadeInOnScroll>
        <div className="px-8 pt-2 w-full max-w-2xl h-auto">
          <Image
            src="/images/po-hearts-25.webp"
            width={2102}
            height={1401}
            alt=""
            className="rounded-4xl shadow-lg shadow-white my-4 border-2 border-border-default"
          />
        </div>
      </FadeInOnScroll>
      <Toaster
        kind="install"
        toastId="install-app-toast"
        message="install pomiamusic.com on your device for the best experience!"
        component={<InstallAppButton />}
      />
    </div>
  );
}
