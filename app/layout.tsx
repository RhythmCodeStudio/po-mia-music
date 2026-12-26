// import from vercel
import { Analytics } from "@vercel/analytics/next";
// import from next
import type { Metadata } from "next";
import Script from "next/script";
// import fonts
import { indieFlower, acme, rubik, agbalumo } from "@/fonts";
// import components
import Header from "../ui/header";
import Footer from "../ui/footer";
import StarrySky from "../ui/starry-sky";
import ScrollToTopButton from "../ui/scroll-to-top-button";
// import styles
import "./globals.css";
// import context providers
import { PushNotificationContextProvider } from "@/context/push-notification-context-provider";
import { InstallContextProvider } from "@/context/install-context-provider";
import { DismissedToastsProvider } from "@/context/dismissed-toasts-context-provider";
// import actions
import { getSession } from "../actions/actions";
// import from auth/admin
import { getAdminAccess } from "@/auth/admin";

export const metadata: Metadata = {
  title: {
    template: "%s | Po Mia | St. Louis, Missouri",
    default: "Po Mia | St. Louis, Missouri",
  },
  description:
    "The official web application for Po Mia. Discover music, shows, media, and more.",
  metadataBase: new URL("https://www.pomiamusic.com/"),
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/en-US",
      "de-DE": "/de-DE",
    },
  },
  openGraph: {
    title: "Po Mia",
    description:
      "Official website for po mia. po mia is an eclectic, up-and-coming singer/songwriter based in St. Louis, MO. They are best known for their versatility of musical styles, colourful stylistic expression, as well as their ability to engage a crowd through their lyricism and captivating performances. Coming from a music therapy educational background, po mia's musical works often tackle themes of identity, love, fear, and navigating real life experiences",
    url: "https://www.pomiamusic.com/",
    siteName: "Po Mia",
    type: "website",
    locale: "en_US",
    // images: [
    //   {
    //     url: "https://www.pomiamusic.com/opengraph-image.png",
    //     width: 960,
    //     height: 691,
    //   },
    // ],
  },
  // include iphone icon for pwa here
  icons: {
    apple: "/icons/apple-touch-icon.png",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isAdmin = (await getAdminAccess()) === "admin";
  const session = await getSession();
  const isAuthenticated = session?.data?.user?.id ? true : false;
  // console.log("RootLayout session:", session);
  // console.log("RootLayout isAuthenticated:", isAuthenticated);
  return (
    <html lang="en">
      <body
        className={`flex flex-col min-h-screen antialiased rainbow-gradient relative ${indieFlower.variable} ${acme.variable} ${rubik.variable} ${agbalumo.variable}`}>
        <Script src="/pwa-install-listener.js" strategy="beforeInteractive" />
        <StarrySky />
        <InstallContextProvider>
          <PushNotificationContextProvider>
            <DismissedToastsProvider>
              <Header isAuthenticated={isAuthenticated} isAdmin={isAdmin} />
              <main className="flex-1 flex flex-col justify-center items-center w-full overflow-x-clip relative">
                <h1 className="sr-only text-4xl lg:text-6xl font-bold text-shadow-black-background-black ">
                  po mia
                </h1>
                {children}
                <ScrollToTopButton />
              </main>
              <Footer />
              <Analytics />
            </DismissedToastsProvider>
          </PushNotificationContextProvider>
        </InstallContextProvider>
      </body>
    </html>
  );
}

// bg-gradient-to-br from-red-400 via-orange-400 via-yellow-400 via-green-500 via-blue-500 via-indigo-400 to-violet-400 dark:from-red-700 dark:via-green-700 dark:via-blue-700 dark:to-violet-700 dark:bg-gradient-to-br
