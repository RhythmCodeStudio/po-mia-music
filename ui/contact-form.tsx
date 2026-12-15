"use client";
// import from vercel
import { track } from "@vercel/analytics";
// import from react
import { useState } from "react";
// import from clsx
import { clsx } from "clsx";
// import from toastify
import { ToastContainer, Zoom, toast } from "react-toastify";
// import components
import FormInput from "./form-input";
import Button from "./button";
import Heading from "./heading";
// import from utils
import {
  validateEmail,
  validateName,
  validatePhone,
  validateMessage,
} from "../utils/utils";
// import actions
import { signUpForMailingList } from "@/actions/actions";
// import from emailjs
import emailjs from "@emailjs/browser";

export default function ContactForm({
  setFormSubmitted,
}: {
  setFormSubmitted: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [mailingListSignup, setMailingListSignup] = useState(true);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");
  const [phoneErrorMessage, setPhoneErrorMessage] = useState("");
  const [nameErrorMessage, setNameErrorMessage] = useState("");
  const [messageErrorMessage, setMessageErrorMessage] = useState("");
  const [deliveryErrorMessage, setDeliveryErrorMessage] = useState("");
  const [buttonSubmitted, setButtonSubmitted] = useState(false);

  const isFormValid =
    validateName(name.trim()) &&
    validateEmail(email.trim()) &&
    (phone.trim() === "" || validatePhone(phone.trim())) &&
    validateMessage(message);

  const showErrorToast = (msg: string) => {
    toast.error(msg, {
      transition: Zoom,
      position: "top-center",
      closeOnClick: true,
      pauseOnHover: true,
      className: "border-2 border-neutral-400 text-white",
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    setState: React.Dispatch<React.SetStateAction<any>>,
  ) => {
    const { name, value } = e.target;
    setState(value);
    // Validate and set error messages
    if (name === "email") {
      setEmailErrorMessage(
        value && !validateEmail(value)
          ? "Please enter a valid email address."
          : "",
      );
    }
    if (name === "name") {
      setNameErrorMessage(
        value && !validateName(value)
          ? "Name can only contain letters and spaces."
          : "",
      );
    }
    if (name === "phone") {
      setPhoneErrorMessage(
        value && !validatePhone(value)
          ? "Please enter a valid phone number."
          : "",
      );
    }
    if (name === "message") {
      setMessageErrorMessage(
        value && !validateMessage(value) ? "Please enter a valid message." : "",
      );
    }
  };

  const handleFormSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    // trim form data
    const trimmedName = name.trim();
    // const trimmedFirstName = firstName.trim();
    // const trimmedLastName = lastName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    // validation  for inputs, handle errors accordingly
    const isEmailValid = validateEmail(trimmedEmail);
    const isPhoneValid = trimmedPhone === "" || validatePhone(trimmedPhone);
    const isNameValid = validateName(trimmedName);
    // const isFirstNameValid = validateName(trimmedFirstName);
    // const isLastNameValid = validateName(trimmedLastName);
    const isMessageValid = validateMessage(message);

    const errors = [];
    if (!isEmailValid) errors.push("email");
    if (!isNameValid) errors.push("name");
    // if (!isFirstNameValid) errors.push("first_name");
    // if (!isLastNameValid) errors.push("last_name");
    if (!isPhoneValid) errors.push("phone");
    if (!isMessageValid) errors.push("message");

    if (errors.length === 0) {
      // All valid
      const emailTemplateParams = {
        name: trimmedName,
        // first_name: trimmedFirstName,
        // last_name: trimmedLastName,
        email: trimmedEmail,
        phone_number: trimmedPhone,
        message: message,
      };

      try {
        // Sign up for mailing list
        if (mailingListSignup) {
          await signUpForMailingList(trimmedEmail);
        }
        // Send email via emailjs
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
          process.env.NEXT_PUBLIC_EMAILJS_CONTACT_FORM_TEMPLATE_ID!,
          emailTemplateParams,
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
        );
        // .then((result) => {
        track("Contact form submission");
        setButtonSubmitted(true);
        setName;
        // setFirstName("");
        // setLastName("");
        setEmail("");
        setPhone("");
        setMessage("");
        setFormSubmitted(true);
        // Reset the button's submitted state after 5 seconds
        setTimeout(() => {
          setButtonSubmitted(false);
        }, 5000);
        // });
      } catch (error) {
        setDeliveryErrorMessage(
          "There was an error delivering your message. Please email me at kevinlong.dev@gmail.com. My apologies for the inconvenience.",
        );
        toast.error(
          <div className="p-2">
            <p>
              there was an error delivering your message. please send me an
              email.
            </p>
            <a
              href="mailto:pomiamusic@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-blue-500 hover:text-blue-700">
              pomiamusic@gmail.com
            </a>
          </div>,
          {
            transition: Zoom,
            position: "top-center",
            closeOnClick: true,
            pauseOnHover: true,
            className: "border-2 border-neutral-400 text-white",
          },
        );
      }
    } else if (errors.length === 1) {
      // One field is invalid
      if (errors[0] === "email")
        showErrorToast("Please enter a valid email address.");
      if (errors[0] === "name") showErrorToast("Please enter a name.");
      if (errors[0] === "phone")
        showErrorToast("Please enter a valid phone number.");
      if (errors[0] === "message") showErrorToast("Please enter a message.");
    } else {
      // Multiple fields invalid
      toast.error("Please fill in all required fields.", {
        transition: Zoom,
        position: "top-center",
        closeOnClick: true,
        pauseOnHover: true,
        className: "border-2 border-neutral-400 text-white",
      });
    }
  };

  return (
    <div className="w-full max-w-6xl text-base">
      <form
        onSubmit={handleFormSubmit}
        className="w-full max-w-6xl mx-auto relative text-shadow-black-background-black">
        <FormInput
          idPrefix="contact-form"
          inputType="input"
          label="name"
          name="name"
          type="text"
          placeholder="enter your name"
          value={name}
          required={true}
          autoComplete="name"
          errorMessage={nameErrorMessage}
          handleChange={handleChange}
          setStateVariable={setName}
        />
        <FormInput
          idPrefix="contact-form"
          inputType="input"
          label="phone"
          name="phone"
          type="tel"
          placeholder="enter your phone number (optional)"
          value={phone}
          required={false}
          autoComplete="tel"
          errorMessage={phoneErrorMessage}
          handleChange={handleChange}
          setStateVariable={setPhone}
        />
        <FormInput
          idPrefix="contact-form"
          inputType="input"
          label="email"
          name="email"
          type="text"
          placeholder="enter your email address"
          value={email}
          required={true}
          autoComplete="email"
          errorMessage={emailErrorMessage}
          handleChange={handleChange}
          setStateVariable={setEmail}
        />
        <FormInput
          idPrefix="contact-form"
          inputType="textarea"
          label="message"
          name="message"
          type="text"
          placeholder="enter your message for po!"
          value={message}
          required={true}
          autoComplete="off"
          errorMessage={messageErrorMessage}
          handleChange={handleChange}
          setStateVariable={setMessage}
        />
        <input
          type="checkbox"
          name="mailing-list-signup"
          id="mailing-list-signup"
          className="m-2 accent-[#00ff00]"
          checked={mailingListSignup}
          onChange={(e) => setMailingListSignup(e.target.checked)}
        />
        <label
          htmlFor="mailing-list-signup"
          className="text-sm text-neutral-300 mx-2">
          sign me up for the po mia mailing list! (i understand that i can
          unsubscribe at any time.)
        </label>

        <div className="flex justify-center items-center p-6 mt-4">
          <span
            className={clsx(
              "transition-opacity duration-700",
              isFormValid && !buttonSubmitted ? "opacity-100" : "opacity-60",
            )}>
            <button
              id="contact-form-submit-button"
              onClick={handleFormSubmit}
              type="submit"
              disabled={!isFormValid || buttonSubmitted}
              aria-disabled={!isFormValid || buttonSubmitted}
              className={clsx(
                "text-shadow-black-background-black border-2 rounded-2xl py-1 px-6 transition duration-700 ease-in-out tracking-widest will-change-transform rainbow-gradient",
                {
                  // enabled styles
                  "border-green-500 hover:border-border-default cursor-pointer shadow-lg shadow-green-500/50 hover:scale-105 active:scale-95":
                    isFormValid && !buttonSubmitted,
                  // disabled styles
                  "border-border-default text-neutral-100 cursor-not-allowed":
                    !isFormValid || buttonSubmitted,
                },
              )}>
              <span className="z-50 font-semibold text-white tracking-wideest">
                {buttonSubmitted ? "message sent!" : "send"}
              </span>
            </button>
          </span>
        </div>
      </form>
      <ToastContainer
        limit={1}
        position="top-center"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        pauseOnFocusLoss
        pauseOnHover
        theme="dark"
        transition={Zoom}
      />
    </div>
  );
}
