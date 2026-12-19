"use client";
// import from react
import { useState, useEffect } from "react";
// import from next
import Image from "next/image";
import { useRouter } from "next/navigation";
// import from cloudinary
import { CldUploadWidget } from "next-cloudinary";
import { removeCalendarEventImage } from "@/actions/cloudinary";
// import types
import type { Venue } from "@/defintions/definitions";
// import actions
import { createCalendarEvent, updateCalendarEvent } from "@/actions/actions";
// import components
import VenueForm from "./venue-form";
import Select from "../select";
import FormInput from "../form-input";
import FormPickerInput from "../form-picker-input";
// import StateAutoComplete from "../state-auto-complete";
import Button from "../button";
import Heading from "../heading";
// import from utils
import { getDayOfWeek } from "@/utils/utils";

interface CalendarEventFormProps {
  venues: Venue[];
  mode: "create" | "update";
  eventId: string;
  initialVenueId?: string;
  initialDate: string;
  initialTime: string;
  initialCost: string;
  initialDescription?: string;
  initialImage?: string;
  initialImagePublicId?: string;
  initialTicketLink?: string;
  initialEventLink?: string;
  initialVenueLink?: string;
  initialMoreInfoLink?: string;
  onClose: () => void;
}

export default function CalendarEventForm({
  venues,
  mode,
  eventId,
  initialDate,
  initialTime,
  initialCost,
  initialVenueId,
  initialDescription,
  initialImage,
  initialImagePublicId,
  initialTicketLink,
  initialEventLink,
  initialVenueLink,
  initialMoreInfoLink,
  onClose,
}: CalendarEventFormProps) {
  console.log("venues", venues);
  const router = useRouter();
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imageUploadError, setImageUploadError] = useState("");
  // initialize state with initial props for editing, or empty/default for create ---
  const [date, setDate] = useState(initialDate || "");
  const dayOfWeek = getDayOfWeek(date);
  const [time, setTime] = useState(initialTime || "");
  const [cost, setCost] = useState(initialCost || "");
  const [venue, setVenue] = useState<Venue | null>(
    venues.find((v) => v.id === initialVenueId) || null,
  );
  const [description, setDescription] = useState(initialDescription || "");
  const [image, setImage] = useState(initialImage || "");
  const [imagePublicId, setImagePublicId] = useState(
    initialImagePublicId || "",
  );
  const [ticketLink, setTicketLink] = useState(initialTicketLink || "");
  const [eventLink, setEventLink] = useState(initialEventLink || "");
  const [venueLink, setVenueLink] = useState(initialVenueLink || "");
  const [moreInfoLink, setMoreInfoLink] = useState(initialMoreInfoLink || "");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [venueFormOpen, setVenueFormOpen] = useState(false);
  const [createdVenues, setCreatedVenues] = useState<Venue[]>([]);

  const availableVenues = [
    ...venues,
    ...createdVenues.filter(
      (created) => !venues.some((v) => v.id === created.id),
    ),
  ];

  // update state if initial props change (for editing different events) ---
  useEffect(() => {
    setDate(initialDate || "");
    setTime(initialTime || "");
    setCost(initialCost || "");
    setDescription(initialDescription || "");
    setImage(initialImage || "");
    setImagePublicId(initialImagePublicId || "");
    setTicketLink(initialTicketLink || "");
    setEventLink(initialEventLink || "");
    setVenueLink(initialVenueLink || "");
    setMoreInfoLink(initialMoreInfoLink || "");
  }, [
    initialDate,
    initialTime,
    initialCost,
    initialDescription,
    initialImage,
    initialImagePublicId,
    initialTicketLink,
    initialEventLink,
    initialVenueLink,
    initialMoreInfoLink,
  ]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setStateVariable: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    const value = e.target.value;
    setStateVariable(value);
  };

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    // if (!eventTitle) newErrors.eventTitle = "Event title is required";
    if (!date) newErrors.date = "Date is required";
    if (!time) newErrors.time = "Time is required";
    // if (!cost) newErrors.cost = "Cost is required";
    if (!venue) newErrors.venue = "Venue is required";
    return newErrors;
  };

  // const handleRemoveImage = async () => {
  //   try {
  //     await removeCalendarEventImage(eventId, imagePublicId);
  //     setImage("");
  //     setImagePublicId("");
  //   } catch (error) {
  //     console.error("Image removal failed:", error);
  //     setImageUploadError("Could not remove the image. Please try again.");
  //   }
  // };

  const handleCancel = async () => {
    if (image && image !== initialImage) {
      if (!imagePublicId) {
        alert("Cannot remove the uploaded image: its public ID is missing.");
        return;
      }

      try {
        const result = await removeCalendarEventImage(imagePublicId, image);
        // console.log("Image cleanup result:", result);
      } catch (error) {
        console.error("Image cleanup failed:", error);
        alert("Could not remove the uploaded image. Please try again.");
        return;
      }
    }
    onClose();
  };

  const handleFormSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      // Optionally, scroll to first error or focus
      return;
    }

    if (!venue) {
      setErrors({ ...validationErrors, venue: "Select a venue" });
      return;
    }

    try {
      if (mode === "update") {
        await updateCalendarEvent({
          id: eventId,
          date: date,
          dayOfWeek,
          time: time,
          cost: cost,
          venueId: venue.id,
          description,
          ticketLink,
          eventLink,
          venueLink,
          moreInfoLink,
          image: image,
          imagePublicId: imagePublicId,
        });
        if (initialImage && initialImage !== image) {
          if (!initialImagePublicId) {
            alert(
              "Event saved, but the old image could not be cleaned up: its public ID is missing.",
            );
          } else {
            try {
              const result = await removeCalendarEventImage(
                initialImagePublicId,
                initialImage,
              );

              if (result === "in-use") {
                console.info(
                  "Old image retained because another event uses it.",
                );
              }
            } catch (error) {
              console.error("Old image cleanup failed:", error);
              alert(
                "Event saved, but the old image could not be removed from Cloudinary.",
              );
            }
          }
        }
        alert("Event updated successfully!");
        onClose();
        router.refresh();
      } else {
        await createCalendarEvent({
          date: date,
          dayOfWeek,
          time: time,
          cost: cost,
          venueId: venue.id,
          description,
          ticketLink,
          eventLink,
          venueLink,
          moreInfoLink,
          image: image,
          imagePublicId: imagePublicId,
        });
        setDate("");
        setTime("");
        setCost("");
        // setVenueName("");
        // setVenueStreetAddress("");
        // setVenueCity("");
        // setVenueState("");
        // setVenueZip("");
        setDescription("");
        setImage("");
        setImagePublicId("");
        setTicketLink("");
        setEventLink("");
        setVenueLink("");
        setMoreInfoLink("");
        setErrors({});
        alert("Event created successfully!");
        onClose();
        router.refresh();
      }
    } catch (err) {
      console.error("Error saving calendar event:", err);
      alert(
        "An error occurred while saving the event. Please try again later.",
      );
    }
  };

  return (
    <div className="flex flex-col space-y-4 w-full">
      <Heading
        headingLevel={2}
        className="text-center text-2xl font-bold"
        text={mode === "update" ? "edit event" : "add a new event"}
      />
      <form onSubmit={handleFormSubmit} className="w-full max-w-3xl mx-auto">
        <Select
          label="Venue"
          placeholder="select or add a venue"
          showPlaceholderOption={false}
          value={venue?.id ?? ""}
          options={[
            { value: "__add_venue__", label: "add a venue" },
            // { value: "", label: "select a venue" },
            ...availableVenues.map((v) => ({
              value: v.id,
              label: `${v.name} (${v.city}, ${v.state})`,
            })),
          ]}
          onChange={(id) => {
            if (id === "__add_venue__") {
              setVenueFormOpen(true);
            } else {
              setVenue(availableVenues.find((v) => v.id === id) ?? null);
            }
          }}
        />
        {errors.venue && <p className="text-red-200 text-xs">{errors.venue}</p>}
        <div className="relative mx-auto w-50 h-50 overflow-hidden rounded-3xl border-2 border-border-default shadow-md shadow-white bg-gray-800/40">
          {image ? (
            <Image
              src={image}
              alt="event image preview"
              fill
              sizes="200px"
              className="object-cover"
              // unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-gray-100">
              No image
            </div>
          )}
        </div>
        <div className="flex justify-center items-center">
          <CldUploadWidget
            signatureEndpoint="/api/cloudinary-signature"
            uploadPreset={
              process.env
                .NEXT_PUBLIC_CLOUDINARY_CALENDAR_EVENT_IMAGE_UPLOAD_PRESET
            }
            options={{
              folder: "pomiamusic.com/calendar-events",
              clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
              maxFileSize: 10 * 1024 * 1024,
              multiple: false,
            }}
            onSuccess={(result) => {
              if (result.info && typeof result.info !== "string") {
                setImage(result.info.secure_url);
                setImagePublicId(result.info.public_id);
                setImageUploadError("");
              }
            }}>
            {({ open }) => (
              <div className="flex gap-4">
                <Button
                  type="button"
                  disabled={uploadingImage}
                  onClick={() => open()}
                  label={image ? "Change Image" : "Upload Image"}
                  className="mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
                  labelClassName="text-shadow-black-background-black"
                />
                {image && (
                  <Button
                    type="button"
                    onClick={() => {
                      setImage("");
                      setImagePublicId("");
                      setImageUploadError("");
                    }}
                    label="Remove Image"
                    className="mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
                    labelClassName="text-shadow-black-background-black"
                  />
                )}
              </div>
            )}
          </CldUploadWidget>
        </div>

        {imageUploadError && (
          <p className="text-sm text-red-500">{imageUploadError}</p>
        )}
        <FormPickerInput
          type="date"
          label="date"
          name="date"
          value={date}
          required={true}
          errorMessage={errors.date || ""}
          handleChange={(e) => handleChange(e, setDate)}
        />
        {dayOfWeek && <p className="text-sm text-gray-400">{dayOfWeek}</p>}

        <FormPickerInput
          type="time"
          label="time"
          name="time"
          value={time}
          required={true}
          errorMessage={errors.time || ""}
          handleChange={(e) => handleChange(e, setTime)}
        />
        <FormInput
          label="cost"
          name="cost"
          inputType="input"
          type="text"
          placeholder=""
          value={cost}
          required={true}
          autoComplete="off"
          errorMessage={errors.cost || ""}
          handleChange={(e) => handleChange(e, setCost)}
          setStateVariable={setCost}
        />
        {/* <FormInput
          label="venue name"
          name="venueName"
          inputType="input"
          type="text"
          placeholder=""
          value={venueName}
          required={true}
          autoComplete="off"
          errorMessage={errors.venueName || ""}
          handleChange={(e) => handleChange(e, setVenueName)}
          setStateVariable={setVenueName}
        />
        <FormInput
          label="street address"
          name="venueStreetAddress"
          inputType="input"
          type="text"
          placeholder=""
          value={venueStreetAddress}
          required={true}
          autoComplete="off"
          errorMessage={errors.venueStreetAddress || ""}
          handleChange={(e) => handleChange(e, setVenueStreetAddress)}
          setStateVariable={setVenueStreetAddress}
        />
        <FormInput
          label="city"
          name="venueCity"
          inputType="input"
          type="text"
          placeholder=""
          value={venueCity}
          required={true}
          autoComplete="off"
          errorMessage={errors.venueCity || ""}
          handleChange={(e) => handleChange(e, setVenueCity)}
          setStateVariable={setVenueCity}
        />
        <StateAutoComplete
          value={venueState}
          errorMessage={venueStateErrorMessage}
          onChange={(nextValue) => {
            setVenueState(nextValue);
            setVenueStateErrorMessage("");
          }}
          onErrorMessageChange={setVenueStateErrorMessage}
        />
        <FormInput
          label="zip code"
          name="venueZip"
          inputType="input"
          type="text"
          placeholder=""
          value={venueZip}
          required={true}
          autoComplete="off"
          errorMessage={errors.venueZip || ""}
          handleChange={(e) => handleChange(e, setVenueZip)}
          setStateVariable={setVenueZip}
        /> */}
        <FormInput
          label="description"
          name="description"
          inputType="textarea"
          type="text"
          placeholder=""
          value={description}
          required={false}
          autoComplete="off"
          errorMessage=""
          handleChange={(e) => handleChange(e, setDescription)}
          setStateVariable={setDescription}
        />
        {/* <FormInput
          label="venue link"
          name="venueLink"
          inputType="input"
          type="text"
          placeholder=""
          value={venueLink}
          required={false}
          autoComplete="off"
          errorMessage=""
          handleChange={(e) => handleChange(e, setVenueLink)}
          setStateVariable={setVenueLink}
        /> */}
        <FormInput
          label="ticket link"
          name="ticketLink"
          inputType="input"
          type="text"
          placeholder=""
          value={ticketLink}
          required={false}
          autoComplete="off"
          errorMessage=""
          handleChange={(e) => handleChange(e, setTicketLink)}
          setStateVariable={setTicketLink}
        />
        <FormInput
          label="more info link"
          name="moreInfoLink"
          inputType="input"
          type="text"
          placeholder=""
          value={moreInfoLink}
          required={false}
          autoComplete="off"
          errorMessage=""
          handleChange={(e) => handleChange(e, setMoreInfoLink)}
          setStateVariable={setMoreInfoLink}
        />
        <div className="flex justify-center gap-6">
          <Button
            type="submit"
            label={mode === "update" ? "update event" : "create event"}
            ariaLabel={mode === "update" ? "update event" : "create event"}
            className="w-30 mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
            labelClassName="text-shadow-black-background-black"
          />
          <Button
            type="button"
            label="cancel"
            onClick={handleCancel}
            ariaLabel="cancel"
            className="w-30 mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
            labelClassName="text-shadow-black-background-black"
          />
        </div>
      </form>
      {venueFormOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-8">
          <div className="rainbow-gradient rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <VenueForm
              mode="create"
              venueId=""
              initialName=""
              initialStreetAddress=""
              initialCity=""
              initialState=""
              initialZip=""
              onCreated={(created) => {
                setCreatedVenues((previous) => [...previous, created]);
                setVenue(created);
                setErrors((previous) => ({ ...previous, venue: "" }));
              }}
              onClose={() => setVenueFormOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
