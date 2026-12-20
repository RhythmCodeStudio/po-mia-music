// import components
import PhotosClient from "@/ui/photos-client";
import Toaster from "@/ui/toaster";

export const metadata = {
  title: "Photos | Po Mia | St. Louis, Missouri",
  description: "Browse the official photo gallery of Po Mia.",
  alternates: {
    canonical: "/photos",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.pomiamusic.com/photos",
    siteName: "Po Mia: St. Louis Musician",
    title: "Photos | Po Mia | St. Louis, Missouri",
    description:
      "Browse the official photo gallery of po mia.",
  },
};

export default function Photos() {
  

  return (
    <>
      <PhotosClient />
      <Toaster toastId="default" />
    </>
  );
}
