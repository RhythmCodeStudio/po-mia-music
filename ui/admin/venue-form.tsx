"use client";
// import from react
import { useEffect, useState } from "react";
// import from next
import { useRouter } from "next/navigation";
// import types
import type { Venue } from "@/defintions/definitions";
// import actions
import { createVenue, updateVenue } from "@/actions/actions";
// import components
import Button from "@/ui/button";
import Checkbox from "@/ui/checkbox";
import FormInput from "@/ui/form-input";
import StateAutoComplete from "@/ui/state-auto-complete";
import AutoComplete from "@/ui/auto-complete";
interface VenueFormProps {
  mode: "create" | "update";
  venueId: string;
  initialName: string;
  initialIsPrivate?: boolean;
  initialStreetAddress: string;
  initialCity: string;
  initialState: string;
  initialZip: string;
  initialLink?: string;
  onClose: () => void;
  onCreated?: (venue: Venue) => void;
}

export default function VenueForm({
  mode,
  venueId,
  initialName,
  initialStreetAddress,
  initialCity,
  initialState,
  initialZip,
  initialLink,
  initialIsPrivate,
  onClose,
  onCreated,
}: VenueFormProps) {
  const router = useRouter();
  const [name, setName] = useState(initialName || "");
  const [isPrivate, setIsPrivate] = useState(initialIsPrivate || false);
  const [streetAddress, setStreetAddress] = useState(
    initialIsPrivate ? "" : initialStreetAddress || "",
  );
  const [zip, setZip] = useState(initialIsPrivate ? "" : initialZip || "");
  const [city, setCity] = useState(initialCity || "");
  const [state, setState] = useState(initialState || "");
  const [link, setLink] = useState(initialLink || "");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    setErrors({});
  }, [name, isPrivate, streetAddress, city, state, zip, link]);

  useEffect(() => {
    setName(initialName || "");
    setIsPrivate(initialIsPrivate || false);
    setStreetAddress(initialIsPrivate ? "" : initialStreetAddress || "");
    setCity(initialCity || "");
    setState(initialState || "");
    setZip(initialIsPrivate ? "" : initialZip || "");
    setLink(initialLink || "");
  }, [
    initialName,
    initialIsPrivate,
    initialStreetAddress,
    initialCity,
    initialState,
    initialZip,
    initialLink,
  ]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!name) newErrors.name = "Name is required";
    if (!isPrivate && !streetAddress.trim())
      newErrors.streetAddress = "Street address is required";
    if (!city) newErrors.city = "City is required";
    if (!state) newErrors.state = "State is required";
    if (!isPrivate && !zip.trim()) newErrors.zip = "Zip code is required";

    return newErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setStateVariable: React.Dispatch<React.SetStateAction<string>>,
  ) => {
    const value = e.target.value;
    setStateVariable(value);
  };

  const handleCancel = async () => {
    onClose();
  };

  const handleVenueFormSubmit = async (
    e: React.SubmitEvent<HTMLFormElement>,
  ) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    // Submit form logic here
    try {
      if (mode === "create") {
        const createdVenue = await createVenue({
          name,
          isPrivate,
          streetAddress,
          city,
          state,
          zip,
          link: link || undefined,
        });
        onCreated?.(createdVenue);
      } else if (mode === "update") {
        await updateVenue({
          id: venueId,
          name,
          isPrivate,
          streetAddress,
          city,
          state,
          zip,
          link: link || undefined,
        });
      }
      onClose();
      router.refresh();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleVenueFormSubmit}>
      <FormInput
        label="name"
        name="name"
        inputType="input"
        type="text"
        placeholder="venue name"
        value={name}
        required={true}
        autoComplete="off"
        errorMessage={errors.name || ""}
        handleChange={(e) => handleChange(e, setName)}
        setStateVariable={setName}
      />
      <Checkbox
        label="private venue"
        name="isPrivate"
        checked={isPrivate}
        onChange={(e) => {
          const checked = e.target.checked;
          setIsPrivate(checked);

          if (checked) {
            setStreetAddress("");
            setZip("");
          }
        }}
        idPrefix="venue"
      />
      <FormInput
        label="street address"
        name="streetAddress"
        inputType="input"
        type="text"
        placeholder="venue street address"
        disabled={isPrivate}
        value={streetAddress}
        required={!isPrivate}
        autoComplete="off"
        errorMessage={errors.streetAddress || ""}
        handleChange={(e) => handleChange(e, setStreetAddress)}
        setStateVariable={setStreetAddress}
      />
      <FormInput
        label="city"
        name="city"
        inputType="input"
        type="text"
        placeholder="venue city"
        value={city}
        required={true}
        autoComplete="off"
        errorMessage={errors.city || ""}
        handleChange={(e) => handleChange(e, setCity)}
        setStateVariable={setCity}
      />
      {/* <StateAutoComplete
        value={state}
        errorMessage={errors.state || ""}
        onChange={(value) => setState(value)}
        required={true}
      /> */}
      <AutoComplete
        options={[
          "Alabama",
          "Alaska",
          "Arizona",
          "Arkansas",
          "California",
          "Colorado",
          "Connecticut",
          "Delaware",
          "Florida",
          "Georgia",
          "Hawaii",
          "Idaho",
          "Illinois",
          "Indiana",
          "Iowa",
          "Kansas",
          "Kentucky",
          "Louisiana",
          "Maine",
          "Maryland",
          "Massachusetts",
          "Michigan",
          "Minnesota",
          "Mississippi",
          "Missouri",
          "Montana",
          "Nebraska",
          "Nevada",
          "New Hampshire",
          "New Jersey",
          "New Mexico",
          "New York",
          "North Carolina",
          "North Dakota",
          "Ohio",
          "Oklahoma",
          "Oregon",
          "Pennsylvania",
          "Rhode Island",
          "South Carolina",
          "South Dakota",
          "Tennessee",
          "Texas",
          "Utah",
          "Vermont",
          "Virginia",
          "Washington",
          "West Virginia",
          "Wisconsin",
          "Wyoming",
        ]}
        value={state}
        onChange={(value) => setState(value)}
        label="state"
        placeholder="state"
      />
      <FormInput
        label="zip"
        name="zip"
        inputType="input"
        type="text"
        placeholder="venue zip code"
        disabled={isPrivate}
        value={zip}
        required={!isPrivate}
        autoComplete="off"
        errorMessage={errors.zip || ""}
        handleChange={(e) => handleChange(e, setZip)}
        setStateVariable={setZip}
      />
      <FormInput
        label="link"
        name="link"
        inputType="input"
        type="text"
        placeholder="website, instagram, etc."
        value={link}
        required={false}
        autoComplete="off"
        errorMessage={errors.link || ""}
        handleChange={(e) => handleChange(e, setLink)}
        setStateVariable={setLink}
      />
      <div className="flex justify-center gap-6">
        <Button
          type="submit"
          label={mode === "update" ? "update venue" : "create venue"}
          ariaLabel={mode === "update" ? "update venue" : "create venue"}
          className="w-40 mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
          labelClassName="text-shadow-black-background-black"
        />
        <Button
          type="button"
          label="cancel"
          onClick={handleCancel}
          ariaLabel="cancel"
          className="w-40 mt-4 text-white rounded-full border-border-default border-2 shadow-white shadow-md px-4 py-1 active:scale-95 transition duration-200 ease-in-out rainbow-gradient-hover bg-black/50 hover:shadow-lg"
          labelClassName="text-shadow-black-background-black"
        />
      </div>
    </form>
  );
}
