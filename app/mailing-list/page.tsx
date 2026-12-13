"use client";
import { useSearchParams } from "next/navigation";
// import components
import MailingListSignUpForm from "../../ui/mailing-list-sign-up-form";

export const metadata = {
  title: "Mailing List Sign Up | Po Mia | St. Louis, Missouri",
  description: "Sign up for the official Po Mia mailing list.",
  alternates: {
    canonical: "/mailing-list",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pomiamusic.com/mailing-list",
    siteName: "Po Mia: St. Louis Musician",
    title: "Mailing List Sign Up | Po Mia | St. Louis, Missouri",
    description:
      "Sign up for the official Po Mia mailing list.",
  },
};

export default function MailingListPage() {
  const searchParams = useSearchParams();
  const mode = searchParams.get("mode");
  return (
    <>
      {mode === "remove" || mode === "sign-up" ? (
        <div className="flex flex-col justify-center items-center w-full p-8">
          {mode === "remove" ? (
            <MailingListSignUpForm mode="remove" />
          ) : (
            <MailingListSignUpForm mode="sign-up" />
          )}
        </div>
      ) : (
        typeof window !== "undefined" && (window.location.href = "/")
      )}
    </>
  );
}
