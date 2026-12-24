"use client";
import { useState } from "react";
import AdminMailingList from "./admin-mailing-list";
import AdminNotificationPanel from "./admin-notification-panel";
import AdminCalendar from "./admin-calendar";
// import Messages from "./messages";
import MusicManager from "./music-manager";
import VenueManager from "./venue-manager";
import Button from "../button";
import Heading from "../heading";
import clsx from "clsx";
// import definitions
import { CalendarEvent, Venue } from "@/defintions/definitions";

interface AdminContainerProps {
  mailingListRows: any[];
  numberOfNotificationSubscriptions?: number;
  calendarEventRows: CalendarEvent[];
  venueRows: Venue[];
}

export default function AdminContainer({
  mailingListRows,
  numberOfNotificationSubscriptions,
  calendarEventRows,
  venueRows,
}: AdminContainerProps) {
  const [view, setView] = useState<
    | "calendar"
    | "mailingList"
    // | "messages"
    | "music"
    | "notifications"
    | "venues"
  >("calendar");

  // Adjust this value based on your shortest panel
  const contentMinHeight = "min-h-[42rem]"; // <-- change as needed

  return (
    <section className="bg-black/50 rounded-4xl shadow-lg shadow-white border-2 border-border-default w-full max-w-6xl min-w-[16rem] flex flex-col items-center p-4 pb-8">
      <Heading
        headingLevel={3}
        className="text-center text-3xl mb-4"
        text="admin panel"
      />
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-6 justify-center w-full px-6">
        <Button
          label="calendar"
          onClick={() => setView("calendar")}
          ariaLabel="View Calendar"
          className={clsx(
            "text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out ",
            view === "calendar"
              ? "rainbow-gradient pointer-events-none"
              : "rainbow-gradient-hover bg-black/50 hover:shadow-lg",
          )}
          labelClassName="text-shadow-black-background-black"
        />
        <Button
          label="notifications"
          onClick={() => setView("notifications")}
          ariaLabel="Send Notifications"
          className={clsx(
            "text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out ",
            view === "notifications"
              ? "rainbow-gradient pointer-events-none"
              : "rainbow-gradient-hover bg-black/50 hover:shadow-lg",
          )}
          labelClassName="text-shadow-black-background-black"
        />
        <Button
          label="mailing list"
          onClick={() => setView("mailingList")}
          ariaLabel="View Mailing List"
          className={clsx(
            "text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out ",
            view === "mailingList"
              ? "rainbow-gradient pointer-events-none"
              : "rainbow-gradient-hover bg-black/50 hover:shadow-lg",
          )}
          labelClassName="text-shadow-black-background-black"
        />
        {/* <Button
          label="Messages"
          onClick={() => setView("messages")}
          ariaLabel="View Messages"
          className={clsx(
             "rounded-full font-semibold px-4 py-2 transition duration-200", // always applied
            view === "messages"
              ? "bg-blue-600 text-white pointer-events-none"
              : "bg-gray-200 text-gray-800"
          )}
        /> */}
        <Button
          label="music"
          onClick={() => setView("music")}
          ariaLabel="View Music Manager"
          className={clsx(
            "text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out ",
            view === "music"
              ? "rainbow-gradient pointer-events-none"
              : "rainbow-gradient-hover bg-black/50 hover:shadow-lg",
          )}
          labelClassName="text-shadow-black-background-black"
        />
        <Button
          label="venues"
          onClick={() => setView("venues")}
          ariaLabel="View Venues"
          className={clsx(
            "text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out ",
            view === "venues"
              ? "rainbow-gradient pointer-events-none"
              : "rainbow-gradient-hover bg-black/50 hover:shadow-lg",
          )}
          labelClassName="text-shadow-black-background-black"
        />
      </div>
      {/* Conditional rendering: only the active panel is mounted */}
      <div className={`w-full ${contentMinHeight} h-auto`}>
        {view === "calendar" && (
          <AdminCalendar
            calendarEventRows={calendarEventRows}
            venueRows={venueRows}
          />
        )}
        {view === "mailingList" && <AdminMailingList rows={mailingListRows} />}
        {view === "notifications" && (
          <AdminNotificationPanel
            numberOfSubscriptions={numberOfNotificationSubscriptions}
          />
        )}
        {/* {view === "messages" && <Messages />} */}
        {view === "music" && <MusicManager />}
        {view === "venues" && <VenueManager venues={venueRows} />}
      </div>
    </section>
  );
}
