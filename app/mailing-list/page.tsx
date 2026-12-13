// import components
import MailingListClient from "@/ui/mailing-list-client";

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
  return (
    <>
      <MailingListClient />
    </>
  );
}
