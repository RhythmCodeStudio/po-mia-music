"use client";
// import from next
import Link from "next/link";
import { useState, useEffect } from "react";
// import definitions
import type { Venue } from "@/defintions/definitions";
// import actions
import {
  getVenues,
  createVenue,
  updateVenue,
  deleteVenue,
  getVenueById,
} from "@/actions/actions";
// import components
import Button from "@/ui/button";
import Heading from "@/ui/heading";
import VenueForm from "@/ui/admin/venue-form";
// import from utils
import { abbreviateState } from "@/utils/utils";
// import from react icons
import { MdDelete, MdEdit, MdClose, MdSearch } from "react-icons/md";

interface VenueManagerProps {
  venues: Venue[];
}

function VenueLink({ link }: { link?: string }) {
  if (!link) return null;

  let url: URL;
  try {
    url = new URL(link);
  } catch {
    return <p>Invalid venue link</p>;
  }

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    return <p>Invalid venue link</p>;
  }

  const host = url.hostname.toLowerCase();
  const isDomain = (domain: string) =>
    host === domain || host.endsWith(`.${domain}`);

  let label = "website";
  if (isDomain("instagram.com")) label = "instagram";
  else if (isDomain("facebook.com") || isDomain("fb.com")) label = "facebook";
  else if (isDomain("tiktok.com")) label = "tiktok";
  else if (isDomain("youtube.com") || isDomain("youtu.be")) label = "youtube";
  else if (isDomain("x.com") || isDomain("twitter.com")) label = "x";

  return (
    <p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="underline">
        {label}
      </a>
    </p>
  );
}

export default function VenueManager({ venues }: VenueManagerProps) {
  const [venueFormModalOpen, setVenueFormModalOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "update">("create");
  const [selectedVenue, setSelectedVenue] = useState<Venue | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const venuesAlphabetical = venues
    .filter((venue) =>
      venue.name.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => a.name.localeCompare(b.name));

  // const handleAddModeToggle = () => setVenueFormModalOpen(!venueFormModalOpen);

  const handleDeleteVenue = (venueId: string) => {
    deleteVenue(venueId);
  };

  useEffect(() => {
    if (!venueFormModalOpen) return;

    const bodyOverflow = document.body.style.overflow;
    const htmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = htmlOverflow;
    };
  }, [venueFormModalOpen]);

  return (
    <section>
      <Heading
        headingLevel={4}
        className="text-2xl text-center text-shadow-black"
        text="venue manager"
      />
      <div className="flex justify-center mt-4 mb-6">
        <Button
          className="text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover"
          labelClassName="text-shadow-black-background-black"
          onClick={() => {
            setFormMode("create");
            setVenueFormModalOpen(true);
          }}
          // ariaLabel="add"
          label="add venue"
        />
      </div>
      <div className="p-2 -mt-4 max-w-xl mx-auto">
        {venues.length === 0 && (
          <p className="mt-6 text-center">
            No venues available. Please add a venue.
          </p>
        )}
        {/* add a search input to filter venues */}
        <div className="relative mt-4 m-2">
          <MdSearch
            size={20}
            aria-hidden="true"
            className="absolute left-2 top-2.5"
          />
          <input
            type="text"
            placeholder="Search venues..."
            className="w-full p-2 pl-9 border rounded"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <ul>
          {venuesAlphabetical.map((venue) => (
            <li
              key={venue.id}
              className="border mt-4 p-2 m-2 text-sm text-shadow-black rounded relative bg-black/50">
              <div className="p-1">
                <Heading
                  headingLevel={5}
                  className="text-lg"
                  text={venue.name}
                />
                <p>{venue.streetAddress}</p>
                <p>
                  {venue.city}, {abbreviateState(venue.state)} {venue.zip}
                </p>
                <VenueLink link={venue.link} />
              </div>

              <div className="flex justify-end self-end gap-2 p-1 absolute bottom-2 right-2">
                <Button
                  onClick={() => {
                    setFormMode("update");
                    setSelectedVenue(venue);
                    setVenueFormModalOpen(true);
                  }}
                  ariaLabel={`edit ${venue.name}`}
                  icon={<MdEdit size={20} />}
                />
                <Button
                  ariaLabel={`delete ${venue.name}`}
                  icon={<MdDelete size={20} />}
                  onClick={() => handleDeleteVenue(venue.id)}
                />
              </div>
            </li>
          ))}
        </ul>
      </div>
      {venueFormModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 px-8 md:px-0">
          <div className="rainbow-gradient rounded-2xl shadow-2xl p-6 max-w-4xl w-full relative max-h-[90vh] overflow-y-auto">
            <Button
              onClick={() => {
                setVenueFormModalOpen(false);
                setSelectedVenue(null);
              }}
              ariaLabel="close"
              icon={<MdClose size={20} />}
              className="absolute top-4 right-4 icon-shadow"
            />
            <VenueForm
              mode={formMode}
              venueId={selectedVenue?.id ?? ""}
              initialName={selectedVenue?.name ?? ""}
              initialIsPrivate={selectedVenue?.isPrivate ?? false}
              initialStreetAddress={selectedVenue?.streetAddress ?? ""}
              initialCity={selectedVenue?.city ?? ""}
              initialState={selectedVenue?.state ?? ""}
              initialZip={selectedVenue?.zip ?? ""}
              initialLink={selectedVenue?.link ?? ""}
              onClose={() => {
                setVenueFormModalOpen(false);
                setSelectedVenue(null);
              }}
              onCreated={() => setSearchTerm("")}
            />
          </div>
        </div>
      )}
    </section>
  );
}
