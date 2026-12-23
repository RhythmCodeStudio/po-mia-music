export const dynamic = "force-dynamic";
// import from next
import { notFound, redirect } from "next/navigation";
// import admin check
import { getAdminAccess } from "@/auth/admin";
// import actions
import { getSubscriptionsFromDB } from "@/lib/notification-subscriptions-db";
import {
  getMailingList,
  getCalendarEvents,
  getVenues,
} from "@/actions/actions";
// import components
import Heading from "@/ui/heading";
import AdminContainer from "@/ui/admin/admin-container";

export default async function AdminPage() {
  const access = await getAdminAccess();

  if (access === "unauthenticated") redirect("/auth/sign-in");
  if (access === "forbidden") notFound();

  const subscriptions = await getSubscriptionsFromDB();

  return (
    <div className="w-full">
      <div className="flex flex-col justify-center items-center w-full">
        <Heading
          text="welcome back po"
          headingLevel={2}
          className="font-bold text-4xl text-shadow-black-background-black tracking-widest"
        />
        <div className="w-full flex justify-center p-8">
          <AdminContainer
            mailingListRows={await getMailingList()}
            numberOfNotificationSubscriptions={subscriptions.length}
            calendarEventRows={await getCalendarEvents()}
            venueRows={await getVenues()}
          />
        </div>
      </div>
    </div>
  );
}
