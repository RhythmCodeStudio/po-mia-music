"use client";
// import from react
import { useState } from "react";
// import from next
import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
// import actions
import { deleteCalendarEvent } from "@/actions/actions";
// import components
import Heading from "./heading";
import GoogleMapsLink from "./google-maps-link";
import Button from "./button";
import CalendarEventForm from "./admin/calendar-event-form";
// import from utils
import { formatDate, formatMonthDay, formatTime } from "../utils/utils";
// import from react icons
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import { MdOutlineContentCopy } from "react-icons/md";

interface CalendarEventProps {
  id: string;
  // title: string;
  date: string;
  dayOfWeek: string;
  time: string;
  cost: string;
  venueName: string;
  venueStreetAddress: string;
  venueCity: string;
  venueState: string;
  venueZip: string;
  image?: string;
  imagePublicId?: string;
  description?: string;
  ticketLink?: string;
  venueLink?: string;
  eventLink?: string;
  moreInfoLink?: string;
}

export default function CalendarEventDisplay({
  id,
  // title,
  date,
  dayOfWeek,
  time,
  cost,
  venueName,
  venueStreetAddress,
  venueCity,
  venueState,
  venueZip,
  description,
  image,
  imagePublicId,
  ticketLink,
  venueLink,
  eventLink,
  moreInfoLink,
}: CalendarEventProps) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [duplicateModalOpen, setDuplicateModalOpen] = useState(false);
  const formattedDate = formatDate(date);
  const formattedTime = formatTime(time);
  const pathname = usePathname();
  const isAdminPath = pathname.startsWith("/admin");
  const isEventPage = pathname.startsWith("/calendar/events/");
  // console.log("formattedDate:", formattedDate);
  // console.log("formattedTime:", formattedTime);
  // console.log("dayOfWeek:", dayOfWeek);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this event?")) {
      await deleteCalendarEvent(id);
      // Option 1: Reload the page
      window.location.reload();
      // Option 2: Call a passed-in onDelete callback to update state in parent (preferred for SPA)
    }
  };

  const handleModalToggle = () => {
    setEditModalOpen(!editModalOpen);
  };

  const handleDuplicateModalToggle = () => {
    setDuplicateModalOpen(!duplicateModalOpen);
  };

  const poster = (
    <div className="relative">
      <Image
        src={image || "/logos/cube-butterfly.png"}
        alt={`Show poster for ${formatMonthDay(date)} at ${venueName}`}
        width={300}
        height={425}
        className={`shadow-md shadow-white rounded-3xl border-2 border-border-default${image ? "" : " p-4"}`}
      />
      <span className="absolute top-4 left-4 rounded-md bg-black/40 px-2 py-1 text-2xl font-bold text-white">
        {formatMonthDay(date)}
      </span>
    </div>
  );

  return (
    <>
      <section className="rainbow-gradient border-border-default border-2 shadow-white shadow-lg rounded-4xl w-full md:min-w-[20rem] text-center font-semibold">
        <div className="w-full bg-black/40 rounded-4xl p-4 shadow-md shadow-white min-h-full flex flex-col items-center gap-2">
          {isEventPage && (
            <Heading
              text={`po mia @ ${venueName.toLowerCase()}`}
              headingLevel={2}
              className="text-4xl font-bold text-shadow-black-background-black"
            />
          )}

          {isEventPage ? (
            poster
          ) : (
            <Link
              href={`/calendar/events/${id}`}
              title={`View details for ${formatMonthDay(date)} at ${venueName}`}>
              {poster}
            </Link>
          )}
          <div className="w-full flex flex-col items-center text-shadow-black-background-black">
            <p>{`${dayOfWeek.toLowerCase()}`}</p>
            <p>{`${formattedDate.toLowerCase()}`}</p>
            <p>{formattedTime}</p>
          </div>
          <p className="text-shadow-black-background-black">
            {cost && cost.toLowerCase() !== "free" ? `${cost}` : "free"}
          </p>
          {/* <Heading
              text={title}
              headingLevel={3}
              className="text-lg md:text-xl font-bold text-shadow-black-background-black underline decoration-[#ff0000] wrap-break-word whitespace-normal min-w-[16rem] max-w-[16rem]"
            /> */}

          {/* <div className="w-full"> */}
          <p className="text-shadow-black-background-black md:text-lg">
            {venueLink ? (
              <a
                href={venueLink}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#ff7f00]"
                title={`Learn more about ${venueName}`}
              >
                {venueName.toLowerCase()}
              </a>
            ) : (
              venueName.toLowerCase()
            )}
          </p>
          <GoogleMapsLink
            addressLineOne={venueStreetAddress.toLowerCase()}
            addressLineTwo={""}
            city={venueCity.toLowerCase()}
            state={venueState.toLowerCase()}
            zipCode={Number(venueZip)}
            className="text-shadow-black-background-black underline decoration-[#ffff00]"
          />
          {ticketLink && (
            <a
              href={ticketLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-shadow-black-background-black underline decoration-[#00ff00]"
              title={`Get tickets for po mia at ${venueName}`}
            >
              tickets
            </a>
          )}
          {moreInfoLink && (
            <a
              href={moreInfoLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-shadow-black-background-black underline decoration-[#8b00ff]"
              title={`More info about po mia at ${venueName} on ${date}`}
            >
              more info
            </a>
          )}
          {description && (
            <p className="text-shadow-black-background-black md:text-lg">
              {description.toLowerCase()}
            </p>
          )}

          {/* if pathname includes "admin", show edit button and delete button */}
          {pathname.includes("admin") && (
            <div className="mt-4 flex justify-center gap-4">
              <Button
                label="edit"
                onClick={handleModalToggle}
                icon={<MdEdit size={20} />}
              />
              <Button
                label="duplicate"
                onClick={handleDuplicateModalToggle}
                icon={<MdOutlineContentCopy size={20} />}
              />
              <Button
                label="delete"
                onClick={handleDelete}
                icon={<MdDelete size={20} />}
              />
            </div>
          )}
          {!isAdminPath && (
            <a
              href={`/api/shows/${id}/calendar`}
              className="inline-block underline hover:decoration-hoverBlue">
              add to calendar
            </a>
          )}
        </div>
      </section>
      {editModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-8 md:px-0">
          <div className="rainbow-gradient rounded-2xl shadow-2xl p-6 max-w-4xl w-full relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={handleModalToggle}
              className="absolute top-2 right-2 text-black hover:text-black text-4xl"
              aria-label="Close"
              type="button">
              &times;
            </button>
            <CalendarEventForm
              mode="edit"
              eventId={id}
              initialImage={image}
              initialImagePublicId={imagePublicId}
              initialDate={date}
              initialTime={time}
              initialCost={cost}
              initialVenueName={venueName}
              initialVenueStreetAddress={venueStreetAddress}
              initialVenueCity={venueCity}
              initialVenueState={venueState}
              initialVenueZip={venueZip}
              initialDescription={description}
              initialTicketLink={ticketLink}
              initialEventLink={eventLink}
              initialVenueLink={venueLink}
              initialMoreInfoLink={moreInfoLink}
              onClose={handleModalToggle}
            />
          </div>
        </div>
      )}
      {duplicateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-8 md:px-0">
          <div className="rainbow-gradient rounded-2xl shadow-2xl p-6 max-w-4xl w-full relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setDuplicateModalOpen(false)}
              className="absolute top-2 right-2 text-black hover:text-black text-4xl"
              aria-label="Close"
              type="button">
              &times;
            </button>
            <CalendarEventForm
              mode="create"
              eventId=""
              initialImage=""
              initialImagePublicId=""
              initialDate={date}
              initialTime={time}
              initialCost={cost}
              initialVenueName={venueName}
              initialVenueStreetAddress={venueStreetAddress}
              initialVenueCity={venueCity}
              initialVenueState={venueState}
              initialVenueZip={venueZip}
              initialDescription={description}
              initialTicketLink={ticketLink}
              initialEventLink={eventLink}
              initialVenueLink={venueLink}
              initialMoreInfoLink={moreInfoLink}
              onClose={() => setDuplicateModalOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
