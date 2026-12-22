"use client";
// import from react
import { useState, type ChangeEvent, type SubmitEvent } from "react";
// import from next
import Link from "next/link";
// import actions
import { signUpForMailingList, removeFromMailingList } from "@/actions/actions";
// import from clsx
import { clsx } from "clsx";
// import from toastify
import { ToastContainer, Zoom, toast } from "react-toastify";
// import components
import Button from "@/ui/button";
import ContactFormInput from "@/ui/form-input";
import Heading from "@/ui/heading";
// import from utils
import { validateEmail } from "@/utils/utils";

type MailingListMode = "sign-up" | "remove";

interface MailingListFormProps {
  mode?: MailingListMode;
  className?: string;
}

type ModeConfig = {
  heading: string;
  submitLabel: string;
  submittedLabel: string;
  errorMessage: string;
  toggleMode: MailingListMode;
  toggleLabel: string;
  action: (email: string) => Promise<unknown>;
};

const MODE_CONFIG: Record<MailingListMode, ModeConfig> = {
  "sign-up": {
    heading: "mailing list sign-up",
    submitLabel: "sign up",
    submittedLabel: "thank you for signing up!",
    errorMessage: "an error occurred while signing up. Please try again later.",
    toggleMode: "remove",
    toggleLabel: "unsubscribe from mailing list",
    action: signUpForMailingList,
  },
  remove: {
    heading: "unsubscribe from mailing list",
    submitLabel: "unsubscribe",
    submittedLabel: "thank you! sign up again at any time!",
    errorMessage:
      "an error occurred while unsubscribing. please try again later.",
    toggleMode: "sign-up",
    toggleLabel: "sign up for mailing list",
    action: removeFromMailingList,
  },
};

export default function MailingListForm({
  mode = "sign-up",
  className,
}: MailingListFormProps) {
  const activeMode: MailingListMode = mode === "remove" ? "remove" : "sign-up";
  const config = MODE_CONFIG[activeMode];
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  // const [error, setError] = useState("");
  const [emailErrorMessage, setEmailErrorMessage] = useState("");

  const isFormValid = validateEmail(email.trim());
  const toggleHref = "/mailing-list?mode=" + config.toggleMode;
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
  ) => {
    const value = e.target.value;
    setEmail(value);
    setEmailErrorMessage(
      value && !validateEmail(value)
        ? "please enter a valid email address."
        : "",
    );
  };

  const handleFormSubmit = async (e: { preventDefault: () => void }) => {
    e.preventDefault();
    // trim form data
    const trimmedEmail = email.trim();
    const isEmailValid = validateEmail(trimmedEmail);
    if (!isEmailValid) {
      setEmailErrorMessage("please enter a valid email address.");
      return;
    }

    try {
      await config.action(trimmedEmail);
      setSubmitted(true);
      setEmail("");
    } catch (err) {
      console.error("Error performing mailing list action:", err);
      showErrorToast(config.errorMessage);
    }
  };

  return (
    <>
      <div className="flex flex-col items-stretch w-full p-4 lg:p-8 bg-black/50 border-border-default border-2 shadow-white shadow-lg rounded-4xl max-w-lg">
        <Heading
          text={config.heading}
          headingLevel={2}
          className="text-xl lg:text-2xl font-semibold text-shadow-black-background-black mb-4 text-center font-indie-flower"
        />
        <form
          onSubmit={handleFormSubmit}
          className="flex flex-col text-shadow-black-background-black">
          <ContactFormInput
            idPrefix="mailing-list-sign-up-form"
            inputType="input"
            label="email address"
            type="email"
            name="email"
            value={email}
            handleChange={handleChange}
            placeholder="enter your email address"
            required={true}
            autoComplete="email"
            errorMessage={emailErrorMessage}
            setStateVariable={setEmail}
          />
          {/* <button
            type="submit"
            disabled={!isFormValid || submitted}
            className={clsx(
              "z-50 border-2 border-border-default p-1 px-4 rounded-full text-sm rainbow-gradient text-shadow-black-background-black transition duration-700 ease-in-out tracking-widest will-change-transform mx-auto",
              {
                "cursor-not-allowed opacity-40": !isFormValid || submitted,
                "border-green-500 hover:border-border-default cursor-pointer opacity-100 hover:scale-105 active:scale-95 shadow-lg shadow-white":
                  isFormValid && !submitted,
              },
            )}>
            <span className="z-50 font-semibold text-white tracking-wideest">
              {submitted ? config.submittedLabel : config.submitLabel}
            </span>
          </button> */}
          <Button
            type="submit"
            disabled={!isFormValid || submitted}
            label={submitted ? config.submittedLabel : config.submitLabel}
            labelClassName="z-50 font-semibold text-white tracking-wideest"
            className={clsx(
              "z-50 border-2 border-border-default p-1 px-4 rounded-full text-sm rainbow-gradient text-shadow-black-background-black transition duration-700 ease-in-out tracking-widest will-change-transform mx-auto disabled:cursor-not-allowed",
              {
                "border-green-500 hover:border-border-default opacity-100 hover:scale-105 active:scale-95 shadow-lg shadow-white":
                  isFormValid && !submitted,
              },
            )}
          />
        </form>
        <ToastContainer />
      </div>
      <div className="flex justify-center mt-12">
        <Link
          href={toggleHref}
          className="text-customBlue hover:underline text-shadow-black">
          {config.toggleLabel}
        </Link>
      </div>
    </>
  );
}
