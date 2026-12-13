// import components
import MailingListSignUpForm from "../../../ui/mailing-list-sign-up-form";

export const metadata = {
  title: "Unsubscribe from Mailing List | Po Mia | St. Louis, Missouri",
  description: "Unsubscribe from the official Po Mia mailing list.",
  alternates: {
    canonical: "/mailing-list/unsubscribe",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pomiamusic.com/mailing-list",
    siteName: "Po Mia: St. Louis Musician",
    title: "Unsubscribe from Mailing List | Po Mia | St. Louis, Missouri",
    description:
      "Unsubscribe from the official Po Mia mailing list.",
  },
};

export default function UnsubscribePage() {
  return (
    <div className="flex flex-col justify-center items-center w-full p-8">
      <MailingListSignUpForm mode="remove" />
    </div>
  );
}